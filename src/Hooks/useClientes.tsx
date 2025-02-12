import { useEffect, useState, useCallback } from "react";
import ClienteService from "@/src/services/Clientes.service";
import { CompanyData } from "../Interfaces/ClientInterface";

export const useClientes = () => {
  const [clientes, setClientes] = useState<CompanyData[]>([]);
  const [loading, setLoading] = useState<boolean>(false)





  //Get all the clients
  const getClientes = useCallback(async () => {
    setLoading(true)
    try {
      const response = await ClienteService.getCLiente();
      const fetchedClientes = response?.data?.data; // Assuming `data.data` holds the array

      if (fetchedClientes) {
        setClientes(fetchedClientes as CompanyData[]);
        setLoading(false)
      }
    } catch (error) {
      console.error("Error fetching clients:", error);
      setLoading(false)
    }
  }, []);


  //Search Clients
  const searchClientesSU = (client: string) => {
    const lowerCaseClient = client.toLowerCase();
  
    const findClientes = clientes.filter(x => 
      x.companyName.toLowerCase().includes(lowerCaseClient) ||
      x.comercialName.toLowerCase().includes(lowerCaseClient) ||
      x.contactName?.toLowerCase().includes(lowerCaseClient)
    );
  
    setClientes(findClientes ?? [...clientes]);
  }
  

  useEffect(() => {
    getClientes();
  }, [getClientes]);

  return { getClientes, clientes, loading,searchClientesSU };
};
