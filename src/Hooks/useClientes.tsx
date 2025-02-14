import { useEffect, useState, useCallback } from "react";
import ClienteService from "@/src/services/Clientes.service";
import { CompanyData } from "../Interfaces/ClientInterface";
import { useRoute } from "@react-navigation/native";

export const useClientes = () => {
  const [clientes, setClientes] = useState<CompanyData[]>([]);
  const [copyClientes, setCopyClientes] = useState<CompanyData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const route = useRoute();

  //Get all the clients with limit
  const getClientes = useCallback(async () => {
    setLoading(true);
    const limit = 10; // Número de clientes por página
    const startIndex = (page - 1) * limit; // Índice de inicio basado en el número de la página
    const endIndex = startIndex + limit; // Índice final basado en el número de la página
  
    try {
      const response = await ClienteService.getCLiente(); // Obtén todos los clientes
      const fetchedClientes = response?.data?.data; // Suponiendo que `data.data` contiene el array de clientes
  
      if (fetchedClientes) {
        const slicedClientes = fetchedClientes.slice(startIndex, endIndex); // Obtén el rango específico de clientes
        setClientes(prevClientes => [...prevClientes, ...slicedClientes as CompanyData[]]);
        setCopyClientes(prevClientes => [...prevClientes, ...slicedClientes as CompanyData[]]);
        setHasMore(slicedClientes.length > 0);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching clients:", error);
      setLoading(false);
    }
  }, [route, page]);
  

  // Load more clients when reaching the bottom of the list
  const loadMoreClientes = () => {
    if (hasMore) {
      setPage(prevPage => prevPage + 1);
    }
  };

  const searchClientesSU = (client: string) => {
    const lowerCaseClient = client.toLowerCase();

    const findClientes = clientes.filter(x => 
      x.companyName.toLowerCase().includes(lowerCaseClient) ||
      x.comercialName.toLowerCase().includes(lowerCaseClient) ||
      x.contactName?.toLowerCase().includes(lowerCaseClient)
    );

    setClientes(client ? findClientes : [...copyClientes]);
  };

  useEffect(() => {
    getClientes();
  }, [getClientes, page]);

  return { getClientes, clientes, loading, loadMoreClientes, searchClientesSU };
};
