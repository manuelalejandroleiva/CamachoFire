import { useEffect, useState, useCallback } from "react";
import ClienteService from "@/src/services/Clientes.service";
import { CompanyData } from "../Interfaces/ClientInterface";
import { useRoute } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import *  as schema from '@/db/schema'


export const useClientes = () => {
  const [clientes, setClientes] = useState<CompanyData[]>([]);
  const [copyClientes, setCopyClientes] = useState<CompanyData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const route = useRoute();
  const db = useSQLiteContext()
 
 const dri = drizzle(db, { schema })

  const addClientesLocal = async (newClientes: CompanyData[]) => {
  
    const existingClientes = await dri.select().from(schema.Clientes).execute();
  
    // Filtrar clientes que no existen en la base de datos
    const nuevosClientes = newClientes.filter(s => 
      //@ts-ignore
      !existingClientes.some(e => e.id === s.id)
    );
  
    // Mapear a la estructura correcta
    const objectData = nuevosClientes.map(s => ({
      comercialName: s.comercialName,
      companyName: s.companyName,
      contactName: s.contactName as string,
      sucursales: +s.offices.length,
      id: s.id
    }));
    
  
    // Insertar solo si hay nuevos clientes
    if (objectData.length > 0) {
      await dri.insert(schema.Clientes).values(objectData);
    }
  };
  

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
        await addClientesLocal(slicedClientes)
        setHasMore(slicedClientes.length > 0);
        setLoading(false);
      }
    } catch (error) {
      // console.error("Error fetching clients:", error);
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


  const getClientLocal=async()=>{
    // await dri.delete(schema.Clientes).execute()
    console.log((await dri.query.Clientes.findMany()))
  }

 

  useEffect(() => {
    getClientes();
    
    
    
  }, [getClientes, page]);

  return { getClientes, clientes, loading, loadMoreClientes, searchClientesSU };
};
