import { useEffect, useState, useCallback } from "react";
import ExtinguisherService from '@/src/services/Extinguisher.service';

import { useRoute } from "@react-navigation/native";
import { CapacityUnit, ClientExtinguisher, Extinguisher, ExtinguisherData, ExtinguisherSucursalData, ExtintorForm } from "../Interfaces/ExtinguisherInterface";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import NetInfo from '@react-native-community/netinfo';
import *  as schema from '@/db/schema'
import { eq } from "drizzle-orm";
import { tags } from "react-native-svg/lib/typescript/xmlTags";
import { useAppDispatch, useAppSelector } from "../Store/hooks";
import { RootState } from "../Store/store";
import { setCliente } from "../Store/Cliente.store";



export const useExtinguisher = (initialSucursal?: number, initialOffice?: number) => {
    const [extinguishers, setExtinguishers] = useState<ExtinguisherSucursalData[]>([]);
    const [extinguishersData, setExtinguisherData] = useState<ExtinguisherData[]>([]);
    const [copyextinguishersData, setcopyextinguishersData] = useState<ExtinguisherData[]>([]);
    const [extinguisherErrors, setExtinguisherErrors] = useState<Record<string, string>>({});

    const [loading, setLoading] = useState<boolean>(false);
    const [loadingSincronize, setLoadingSincronize] = useState<boolean>(false)
    const { counter } = useAppSelector((state: RootState) => state.ClienteStore);
    const [visible, setVisible] = useState<boolean>(false)
    const [page, setPage] = useState<number>(1);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const db = useSQLiteContext()
    const dispatch = useAppDispatch()

    const dri = drizzle(db, { schema })

    //Get all the clients with limit

    const addExtinguisherLocal = async (extinguishers: ExtinguisherData[]) => {
        try {
            const existingExtintores = await dri.select({ id: schema.Extintores.id }).from(schema.Extintores).execute();
            const existingExtintoresNames = new Set(existingExtintores.map(extinguisher => extinguisher.id));
            // Filter out clients that already exist
            const uniqueExtinguishers = extinguishers.filter(s => !existingExtintoresNames.has(s.id));
            const objectExtinguishers = uniqueExtinguishers.map(s => ({

                description: String(s.description),
                id_false: s.id

            }));

            await dri.insert(schema.Extintores)
                .values(objectExtinguishers)
                .returning({ id: schema.Extintores.id })
                .execute();

        } catch (error) {
            console.log(error)


        }

    }




    const getExtinguishersAll = useCallback(async (element?: boolean) => {
        if (!db) {
            console.error("Database is not initialized or closed");
            return;
        }
        setLoading(true);
        const limit = 10; // Número de clientes por página
        const startIndex = (page - 1) * limit; // Índice de inicio basado en el número de la página
        const endIndex = startIndex + limit; // Índice final basado en el número de la página
        if (element) {
            const response = await ExtinguisherService.getExtinguishers(); // Obtén todos los clientes
            const fetchedExtinguishers = response?.data; // Suponiendo que `data` contiene el array de clientes
            if (fetchedExtinguishers) {
                const slicedExtinguishers = fetchedExtinguishers.slice(startIndex, endIndex); // Obtén el rango específico de clientes
                setExtinguisherData(prevExtinguishers => {
                    // Filter out duplicate extinguishers based on unique identifier (e.g., 'id')
                    const newExtinguishers = slicedExtinguishers.filter(newExt => !prevExtinguishers.some(prevExt => prevExt.id === newExt.id));
                    return [...prevExtinguishers, ...newExtinguishers];
                });

                setcopyextinguishersData(prevCopyExtinguishers => {
                    const newCopyExtinguishers = slicedExtinguishers.filter(newExt => !prevCopyExtinguishers.some(prevExt => prevExt.id === newExt.id));
                    return [...prevCopyExtinguishers, ...newCopyExtinguishers];
                });
                addExtinguisherLocal(slicedExtinguishers as ExtinguisherData[])
                setHasMore(slicedExtinguishers.length === limit);
                setLoading(false)
            }

        } else {
            const existingExtinguishers = await dri.select().from(schema.Extintores).execute();

            const companyExtinguishers: ExtinguisherData[] = existingExtinguishers.map(item => ({
                id: item.id,
                capacity: 0,
                capacityUnit: 'KILOGRAMOS' as CapacityUnit,
                description: item.description,
                status: 1,
                createdAt: new Date(),
                updatedAt: new Date(),
                deletedAt: null,
                Agents: null,
                Brands: null,


            }))
            setExtinguisherData(prevExtinguishers => {
                // Filter out duplicate extinguishers based on unique identifier (e.g., 'id')
                const newExtinguishers = companyExtinguishers.filter(newExt => !prevExtinguishers.some(prevExt => prevExt.id === newExt.id));
                return [...prevExtinguishers, ...newExtinguishers];
            });
            setcopyextinguishersData(prevExtinguishers => {
                // Filter out duplicate extinguishers based on unique identifier (e.g., 'id')
                const newExtinguishers = companyExtinguishers.filter(newExt => !prevExtinguishers.some(prevExt => prevExt.id === newExt.id));
                return [...prevExtinguishers, ...newExtinguishers];
            });

        }





    }, [page, db]);


    // Load more clients when reaching the bottom of the list
    const loadMoreExtinguishers = () => {
        if (hasMore) {
            setPage(prevPage => prevPage + 1);
        }
    };


    const loadMinisExtinguishers = () => {
        if (hasMore) {
            setPage(prevPage => prevPage - 1);
        }
    };


    const searchExtinguisher = (description: string) => {
        if (description) {
            setExtinguisherData(x => x.filter(s => s.description.toLowerCase().includes(description.toLowerCase())));
        } else if (visible) {
            setExtinguisherData([...copyextinguishersData]);
        }
    };

    const changevisiblestate = () => {

        setVisible(!visible)
        setExtinguisherData([...copyextinguishersData])


    }



    const handleNetInfoChange = useCallback(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            getExtinguishersAll(state.isConnected as boolean);
        });

        return () => {
            unsubscribe(); // Clean up the listener when it's no longer needed
        };
    }, [getExtinguishersAll]);




    const syncronize = async () => {
        setVisible(true);
        setLoadingSincronize(true);
        try {
            const data = await dri.query.ExtintoresSucursalesTable.findMany({}).execute();
            const clientExtinguishers: ClientExtinguisher[] = data.map(s => ({
                idClient: s.idCliente,
                idOffice: s.idOffice,
                idExtinguisher: s.id_extintor,
                clientFolio: s.folio,
                labelCode: s.tag,
                status: 1,
                manufacturingDate: new Date(s.fechafabricacion),
                clientLocation: s.ubicacion,
                aditionalComment: s.comentarios,
                lastMaintenance: s.ultimo_mantenimiento,
                lastRecharge: s.ultima_recarga,
                phDates: s.ph,
            }));

            const payload = { clientExtinguishers };

            const response = await ExtinguisherService.bulkExtinguisher(payload);
            //@ts-ignore
            for (const [key, value] of Object.entries(response.clientExtinguishersResultMap)) {
                if (String(value).includes("id")) {
                    const data = (await dri.query.ExtintoresSucursalesTable.findMany({}).execute()).find(x => x.tag === key);
                    if (data) {
                        await dri
                            .delete(schema.ExtintoresSucursalesTable)
                            .where(eq(schema.ExtintoresSucursalesTable.tag, data.tag));
                    }
                }
            }
            dispatch(setCliente({ counter: (counter as number) + 1 }));


            //@ts-ignore
            setExtinguisherErrors(response.clientExtinguishersResultMap);
        } catch (error) {
            console.log("Error sincronizando extintores:", error);
        } finally {
            setLoadingSincronize(false);
        }
    };


    const cleanExtingisher = async () => {
        setExtinguisherErrors({})
        setVisible(false)
    }

    useEffect(() => {
        const cleanup = handleNetInfoChange();
        return cleanup;
    }, [handleNetInfoChange]);

    return {

        extinguishers,
        extinguisherErrors,
        loading,
        loadingSincronize,
        cleanExtingisher,
        visible,
        changevisiblestate,
        loadMoreExtinguishers,
        extinguishersData,
        loadMinisExtinguishers,
        searchExtinguisher,
        getExtinguishersAll,
        syncronize

    };
};
