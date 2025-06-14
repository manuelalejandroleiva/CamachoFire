import { useEffect, useState, useCallback } from "react";
import ExtinguisherService from '@/src/services/Extinguisher.service';

import { useRoute } from "@react-navigation/native";
import { CapacityUnit, ClientExtinguisher, ClientExtinguisherForm, Extinguisher, ExtinguisherData, ExtinguisherSucursalData, ExtintorForm } from "../Interfaces/ExtinguisherInterface";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import NetInfo from '@react-native-community/netinfo';
import *  as schema from '@/db/schema'
import { and, eq, or } from "drizzle-orm";
import { tags } from "react-native-svg/lib/typescript/xmlTags";
import { useAppDispatch, useAppSelector } from "../Store/hooks";
import { RootState } from "../Store/store";
import { setCliente } from "../Store/Cliente.store";
import { checkInternetConnection } from "@/lib/Outputs";
import { useAuth } from "./useAuth";
import { navigates } from "@/RootNavigation";





export const useExtinguisher = (initialSucursal?: number, initialOffice?: number) => {
    const [extinguishers, setExtinguishers] = useState<ExtinguisherSucursalData[]>([]);
    const [extinguishersData, setExtinguisherData] = useState<ExtinguisherData[]>([]);
    const [copyextinguishersData, setcopyextinguishersData] = useState<ExtinguisherData[]>([]);
    const [extinguisherErrors, setExtinguisherErrors] = useState<Record<string, string>>({});
    const { idCLiente, officeId } = useAppSelector((state: RootState) => state.ClienteExtintor);
    const { showToast } = useAuth()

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





    }, [page, db, counter]);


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


    const searchExtinguisher = async (description: string) => {
        const check = await checkInternetConnection()
        if (check) {
            if (description) {
                setExtinguisherData(x => x.filter(s => s.description.toLowerCase().includes(description.toLowerCase())));
            } else if (visible) {
                setExtinguisherData(copyextinguishersData);
            }

        } else {
            // Paso 1: Obtener los datos
            const allExtintores = await dri.select().from(schema.Extintores).execute();

            // Paso 2: Filtrar por descripción (si se proporciona)
            const searchTerm = (description ?? '').trim().toLowerCase();
            const filtered = allExtintores.filter(x =>
                x.description?.toLowerCase().includes(searchTerm)
            );

            // Paso 3: Eliminar duplicados por id_false (o id si no existe)
            const uniqueByIdFalse = Object.values(
                filtered.reduce((acc, item) => {
                    const key = item.id_false ?? item.id;
                    if (!acc[key]) acc[key] = item;
                    return acc;
                }, {} as Record<number, typeof filtered[number]>)
            );


            // Paso 4: Mapear al formato ExtinguisherData
            //@ts-ignore
            const extinguishers: ExtinguisherData[] = uniqueByIdFalse.map(item => ({
                id: item.id_false ?? item.id,
                capacity: 0,
                capacityUnit: 'KILOGRAMOS',
                description: item.description,
                status: 1,
                createdAt: new Date(),
                updatedAt: new Date(),
                deletedAt: null,
                Agents: null,
                Brands: null,
            }));

            //console.log(extinguishers)

            //Paso 5: Actualizar estado sin duplicados
            setExtinguisherData(extinguishers);
            setcopyextinguishersData(extinguishers);




        }
    }

    const changevisiblestate = async () => {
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
            // 1. Obtener extintores locales filtrados por cliente y oficina
            if (idCLiente != null && officeId != null) {
                const localData = await dri.query.ExtintoresSucursalesTable.findMany({
                    where: and(
                        eq(schema.ExtintoresSucursalesTable.idCliente, idCLiente),
                        eq(schema.ExtintoresSucursalesTable.idOffice, officeId)
                    )
                }).execute();

                const clientExtinguishers: ClientExtinguisher[] = localData.map(s => ({
                    idClient: s.idCliente,
                    idOffice: s.idOffice,
                    idExtinguisher: s.id_extintor,
                    clientFolio: s.folio,
                    labelCode: s.tag,
                    status: 1,
                    manufacturingDate: new Date(s.fechafabricacion.replace(/\//g, "-")),
                    clientLocation: s.ubicacion,
                    aditionalComment: s.comentarios,
                    lastMaintenance: s.ultimo_mantenimiento,
                    lastRecharge: s.ultima_recarga,
                    phDates: s.ph,
                }));

                // 3. Enviar los datos a la API
                const payload = { clientExtinguishers };
                const response = await ExtinguisherService.bulkExtinguisher(payload);
                //@ts-ignore
                const resultMap = response.clientExtinguishersResultMap;


                for (const [key, value] of Object.entries(resultMap)) {
                    //@ts-ignore
                    setExtinguisherErrors(prevState => ({
                        ...prevState,
                        [key]: value
                    }));
                    // 4. Actualizar o eliminar los registros en la base de datos local
                    if (typeof value === "string" && value.toLowerCase().includes("exito")) {
                        await dri.delete(schema.ExtintoresSucursalesTable).where(
                            and(
    
                                eq(schema.ExtintoresSucursalesTable.idCliente, idCLiente as number),
                                eq(schema.ExtintoresSucursalesTable.idOffice, officeId as number),
                                eq(schema.ExtintoresSucursalesTable.tag, key)
                            )
                        );
                    }
                   
                }
            }

            // 5. Actualizar estado y errores
            dispatch(setCliente({ counter: (counter as number) + 1 }));


        } catch (error) {
            console.log("Error sincronizando extintores:", error);
        } finally {
            setLoadingSincronize(false);
        }
    };

    const cleanExtingisher = async () => {
        setExtinguisherErrors({});
        setVisible(false);
    };

    useEffect(() => {
        const cleanup = handleNetInfoChange();
        return cleanup;
    }, [handleNetInfoChange]);






    useEffect(() => {
        const cleanup = handleNetInfoChange();
        return cleanup;
    }, [handleNetInfoChange]);




    const replaceTagExtinguishers = async (data: ClientExtinguisherForm) => {
        const check = await checkInternetConnection()
        if (check) {
            if (data.extinguisherLabelCode) {
                setLoading(true)
                try {
                    const request = await ExtinguisherService.Replacetag(data)
                    //@ts-ignore
                    if (request.msg.toLowerCase().includes("reemplazada")) {
                        dispatch(setCliente({ counter: (counter as number) + 1 }));
                        //@ts-ignore
                        showToast(request.msg as string, "info")
                        navigates("ExtintoresSucursal")
                        setLoading(false)

                    } else {
                        //@ts-ignore
                        showToast(request.msg as string, "danger")
                    }

                } catch (error) {
                    console.log(error)
                }
            } else {
                showToast("Debe de insertar la etiqueta a consumir", "danger ")
            }

        } else {            
            const result = await dri
            .update(schema.ExtintoresSucursalesTable)
            .set({ tag: data.extinguisherLabelCode })
            .where(eq(schema.ExtintoresSucursalesTable.id, data.clientextinguisherId));
            if(result.changes){
                dispatch(setCliente({ counter: (counter as number) + 1 }));
                navigates("ExtintoresSucursal")
                setLoading(false)
            }


                      



        }





    }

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
        syncronize,
        replaceTagExtinguishers

    };
}

