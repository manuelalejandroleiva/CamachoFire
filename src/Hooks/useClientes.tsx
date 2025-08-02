import { useEffect, useState, useCallback, useRef } from "react";
import ClienteService from "@/src/services/Clientes.service";
import { Clientcategory, ClientPayment, CompanyData, CompanySize } from "../Interfaces/ClientInterface";
import { useRoute } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import *  as schema from '@/db/schema'
import { connect } from "react-redux";
import { checkInternetConnection } from "@/lib/Outputs";
import NetInfo from '@react-native-community/netinfo';
import { useAppDispatch } from "../Store/hooks";
import { setCliente } from "../Store/Cliente.store";
import { debounce, slice } from 'lodash';
import { Client, Clients, Datum } from "../Interfaces/ClientLightInterface";
import { ScrollView } from "react-native-gesture-handler";
import { useAuth } from "./useAuth";
import { Data, Office } from "../Interfaces/Data";


export const useClientes = () => {
  const [clientes, setClientes] = useState<Datum[]>([]);
  const [copyClientes, setCopyClientes] = useState<Datum[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const scrollRef = useRef<ScrollView>(null);
  const [isSearching, setIsSearching] = useState(false);
  const clientesRef = useRef<Datum[]>([]);
  const { showToast } = useAuth()


  const db = useSQLiteContext()

  const dri = drizzle(db, { schema })





  const addClientesLocal = async (newClientes: CompanyData[]) => {
    try {
      // Obtener IDs de clientes ya existentes
      const existingClients = await dri
        .select({ id: schema.Clientes.id })
        .from(schema.Clientes)
        .execute();
      const existingClientIds = new Set(existingClients.map(client => client.id));

      // Separar clientes existentes y nuevos
      const existing = newClientes.filter(c => existingClientIds.has(c.id));
      const uniqueClients = newClientes.filter(c => !existingClientIds.has(c.id));

      if (existing.length > 0) {
        const nombres = existing.map(c => c.comercialName || `ID ${c.id}`).join(", ");
        alert(`Los siguientes clientes ya existen: ${nombres}`);
      }

      if (uniqueClients.length === 0) return;

      const objectData = uniqueClients.map(c => ({
        comercialName: String(c.comercialName),
        clientes_id: Number(c.id),
        companyName: String(c.companyName),
        contactName: String(c.contactName || ""),
        sucursales: Number(c.offices?.length || 0),
      }));

      // Insertar clientes únicos
      const insertedClientes = await dri.insert(schema.Clientes)
        .values(objectData)
        .returning({ id: schema.Clientes.id })
        .execute();

      // Obtener IDs de sucursales ya existentes
      const existingSucursales = await dri
        .select({ sucursal_id: schema.Sucursales.sucursal_id })
        .from(schema.Sucursales)
        .execute();
      const existingSucursalIds = new Set(existingSucursales.map(s => s.sucursal_id));

      // Insertar sucursales por cliente
      for (let i = 0; i < uniqueClients.length; i++) {
        const cliente = uniqueClients[i];
        const sucursales = cliente.offices?.map(s => ({
          company_name: String(s.companyName || ""),
          description: String(s.companyName || ""),
          matriz: s.parentOffice == null || s.parentOffice === false ? "No" : "Si",
          sucursal_id: s.id,
          extintores_sucursal: 0,
          sucursales_clientes: insertedClientes[i]?.id || null,
        })) || [];

        const sucursalesToInsert = sucursales.filter(s => !existingSucursalIds.has(s.sucursal_id));

        if (sucursalesToInsert.length > 0) {
          //@ts-ignore
          await dri.insert(schema.Sucursales).values(sucursalesToInsert).execute();
        }
      }

      alert('Clientes insertados correctamente');
    } catch (error) {
      console.log("Error:", "Failed to connect to the database:", error);
    }
  };

  useEffect(() => {
    clientesRef.current = clientes;
  }, [clientes]);

  const getClientes = useCallback(async (element?: boolean) => {
    if (!db) {
      console.error("Database is not initialized or closed");
      return;
    }

    if (isSearching) return;

    const limit = 20;
    const startIndex = (page - 1) * limit;

    setLoading(true);

    try {
      const response = await ClienteService.getallData();
      if (response instanceof Error || response?.msg?.includes('Error')) {
        showToast(response?.error ?? 'Error desconocido', 'danger');
        return;
      }

      const { clients, extinguisherRoutes, offices }: Data = response.data;

      await insertNuevosClientes(clients);
      await insertNuevasRutas(extinguisherRoutes);
      await insertNuevasOffices(offices)


      const localClientes = await dri.select().from(schema.Clientes).execute();
      const slicedClientes = localClientes.slice(startIndex, startIndex + limit);

      //@ts-ignore
      setClientes(slicedClientes);
      //@ts-ignore
      setCopyClientes(slicedClientes);
      setHasMore(slicedClientes.length === limit);
    } catch (error) {
      console.error("Error al obtener clientes:", error);
    } finally {
      setLoading(false);
    }
  }, [page, db]);

  // Helpers
  const insertNuevosClientes = async (fetchedClients: any[]) => {
    const existing = await dri.select().from(schema.Clientes).execute();
    const existingIds = new Set(existing.map(c => c.clientes_id));

    const nuevos = fetchedClients.filter(c => !existingIds.has(c.id))
      .map(c => ({
        companyName: c.companyName,
        comercialName: c.comercialName,
        clientes_id: c.id,
        contactName: '',
        sucursales: 0,
      }));

    if (nuevos.length)
      await dri.insert(schema.Clientes).values(nuevos).returning({ id: schema.Clientes.id }).execute();
  };

  const insertNuevasRutas = async (fetchedRoutes: any[]) => {
    const existing = await dri.select().from(schema.Rutas).execute();
    const existingIds = new Set(existing.map(r => r.name));

    const nuevos = fetchedRoutes
      .filter(r => !existingIds.has(r.name)) // Usa r.code para verificar duplicado
      .map(r => ({
        name: r.code, // Coincide con lo que se usa para la verificación
        fecha: r.openedAt instanceof Date ? r.openedAt.toISOString() : r.openedAt ?? '',
        offices_visit: 0,
        route_type: r.type,
        taller: r.workshop?.name ?? ''
      }));

    if (nuevos.length) {
      await dri
        .insert(schema.Rutas)
        .values(nuevos)
        .returning({ id: schema.Rutas.id })
        .execute();
    }
  };

  const insertNuevasOffices = async (offices: Office[]) => {

    const existing = await dri.select().from(schema.Sucursales).execute();
    const existingIds = new Set(existing.map(c => c.company_name));

    const nuevos = offices.filter(c => !existingIds.has(c.companyName))
      .map(c => ({
        ...c,
        company_name: c.companyName,
        description: c.eppDocument,
        sucursal_id: c.id,
        matriz: '',
        extintores_sucursal: 0,
        sucursales_clientes: c.clients_id,
        contact_name: '', // si lo requiere el esquema
      }));
    if (nuevos.length)
      await dri.insert(schema.Sucursales).values(nuevos).returning({ id: schema.Sucursales.id }).execute();



  }






  const handleNetInfoChange = useCallback(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (!isSearching) {
        getClientes(state.isConnected as boolean);
      }
    });

    return () => {
      unsubscribe(); // Clean up the listener when it's no longer needed
    };
  }, [getClientes, page, isSearching]);

  useEffect(() => {
    const cleanup = handleNetInfoChange();
    return cleanup;
  }, [handleNetInfoChange]);


  // Load more clients when reaching the bottom of the list
  const loadMoreClientes = () => {
    if (hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const loadPreviousClientes = () => {
    if (page > 1) {
      setPage(prev => prev - 1);
    }
  };





  const searchClientesSU = useCallback(
    debounce(async (client: string) => {
      const trimmedClient = client.trim().toLowerCase();
      if (client.length > 0) {
        setIsSearching(true); // ← indicamos que estamos buscando

        try {
          const response = await ClienteService.searchCliente(trimmedClient);
          //@ts-ignore
          if (response?.data?.length) {
            //@ts-ignore
            const data = response.data;
            const newData = data.map((item: any) => ({ ...item }));

            setClientes([]);
            setClientes(newData);
            setCopyClientes(newData);
            scrollRef.current?.scrollTo({ y: 0, animated: true });
          } else {
            setClientes([]);
          }
        } catch (err) {
          console.log("Error al buscar clientes:", err);
        }

      } else {
        setIsSearching(!isSearching)
      }

    }, 300),
    [copyClientes]
  );







  // useEffect(() => {
  //   getClientes();



  // }, [getClientes]);

  return { getClientes, clientes, loading, loadMoreClientes, searchClientesSU, addClientesLocal, loadPreviousClientes, scrollRef };
};
