import { useEffect, useState, useCallback } from "react";
import ClienteService from "@/src/services/Clientes.service";
import { Clientcategory, ClientPayment, CompanyData } from "../Interfaces/ClientInterface";
import { useRoute } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import *  as schema from '@/db/schema'
import { connect } from "react-redux";
import { checkInternetConnection } from "@/lib/Outputs";
import NetInfo from '@react-native-community/netinfo';
import { useAppDispatch } from "../Store/hooks";
import { setCliente } from "../Store/Cliente.store";


export const useClientes = () => {
  const [clientes, setClientes] = useState<CompanyData[]>([]);
  const [copyClientes, setCopyClientes] = useState<CompanyData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  


  const db = useSQLiteContext()

  const dri = drizzle(db, { schema })

  const addClientesLocal = async (newClientes: CompanyData[]) => {
    try {
      // Fetch existing clients from the database (based on unique identifier)
      const existingClients = await dri.select({ id: schema.Clientes.id }).from(schema.Clientes).execute();
      const existingClientNames = new Set(existingClients.map(client => client.id));

      // Filter out clients that already exist
      const uniqueClients = newClientes.filter(s => !existingClientNames.has(s.id));

      const objectData = uniqueClients.map(s => ({
        comercialName: String(s.comercialName),
        clientes_id: Number(s.id),
        companyName: String(s.companyName),
        contactName: String(s.contactName || ""),
        sucursales: Number(s.offices?.length || 0),
      }));

      console.log(objectData)
      // Insert new unique clients into the Clientes table
      const insertedClientes = await dri.insert(schema.Clientes)
        .values(objectData)
        .returning({ id: schema.Clientes.id })
        .execute();

      uniqueClients.forEach(async (sucursales, i) => {
        const sucursaless = sucursales.offices?.flatMap(s => ({
          company_name: String(s.companyName || ""),
          description: String(s.companyName || ""),
          matriz: s.parentOffice ? "Si" : "No",
          sucursal_id:s.id,
          extintores_sucursal: 0,
          sucursales_clientes: insertedClientes[i]?.id || null, // Ensure correct mapping

        }))
        console.log(sucursaless)

        if (sucursaless && sucursaless.length > 0) {
          //@ts-ignore
          await dri.insert(schema.Sucursales).values(sucursaless).execute();
        }
      });



      alert('Clientes annadidos correctamente')

    } catch (error) {
      console.log("Error:", "Failed to connect to the database:", error);
    }

  };
  
  const getClientes = useCallback(async (element?: boolean) => {
    if (!db) {
      console.error("Database is not initialized or closed");
      return;
    }

    setLoading(true);
    const limit = 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    if (element) {
      const response = await ClienteService.getCLiente();
      if (response instanceof Error) {
        throw response;
      }

      const fetchedClientes = response?.data?.data;
      if (fetchedClientes && fetchedClientes.length > 0) {
        const slicedClientes = fetchedClientes.slice(startIndex, endIndex);

        setClientes(prev => [
          ...prev,
          ...slicedClientes.filter(newItem => !prev.some(existingItem => existingItem.id === newItem.id))
        ]);
        setCopyClientes(prev => [
          ...prev,
          ...slicedClientes.filter(newItem => !prev.some(existingItem => existingItem.id === newItem.id))
        ]);
        setHasMore(slicedClientes.length > 0);
      } else {
        throw new Error("No API data available");
      }
    } else {
      const existingClientes = await dri.select().from(schema.Clientes).execute();

      const companyDataArray: CompanyData[] = existingClientes.map((item) => ({
        id: item.id,
        companyName: item.companyName,
        comercialName: item.comercialName,
        contactName: item.contactName,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        clientCategory_idclientCategory: 0,
        companySize_idcompanySize: 0,
        accountExecutive_users: null,
        user: null,
        clientcategory: {} as Clientcategory,
        companysize: {} as Clientcategory,
        clientContacts: [],
        clientDocuments: [],
        clientPayment: {} as ClientPayment,
        offices: item.sucursales as any,
      }));

      setClientes(prev => [
        ...prev,
        ...companyDataArray.filter(newItem => !prev.some(existingItem => existingItem.id === newItem.id))
      ]);
      setCopyClientes(prev => [
        ...prev,
        ...companyDataArray.filter(newItem => !prev.some(existingItem => existingItem.id === newItem.id))
      ]);
    }

    setLoading(false);
  }, [page, db]);



  const handleNetInfoChange = useCallback(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      getClientes(state.isConnected as boolean);
    });

    return () => {
      unsubscribe(); // Clean up the listener when it's no longer needed
    };
  }, [getClientes]);

  useEffect(() => {
    const cleanup = handleNetInfoChange();
    return cleanup;
  }, [handleNetInfoChange]);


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






  // useEffect(() => {
  //   getClientes();



  // }, [getClientes]);

  return { getClientes, clientes, loading, loadMoreClientes, searchClientesSU, addClientesLocal };
};
