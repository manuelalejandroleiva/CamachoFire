import { useEffect, useState, useCallback } from "react";
import ExtinguisherService from '@/src/services/Extinguisher.service';

import { useRoute } from "@react-navigation/native";
import { Extinguisher, ExtinguisherData, ExtinguisherSucursalData, ExtintorForm } from "../Interfaces/ExtinguisherInterface";



export const useExtinguisher = (initialSucursal?: number, initialOffice?: number) => {
    const [extinguishers, setExtinguishers] = useState<ExtinguisherSucursalData[]>([]);
    const [extinguishersData, setExtinguisherData] = useState<ExtinguisherData[]>([]);
    const [copyextinguishersData, setcopyextinguishersData] = useState<ExtinguisherData[]>([]);

    const [loading, setLoading] = useState<boolean>(false);
    const [visible, setVisible] = useState<boolean>(false)
    const [page, setPage] = useState<number>(1);
    const [hasMore, setHasMore] = useState<boolean>(true);


    //Get all the clients with limit






    const getExtinguishersAll = useCallback(async () => {
        setLoading(true);
        const limit = 10; // Número de clientes por página
        const startIndex = (page - 1) * limit; // Índice de inicio basado en el número de la página
        const endIndex = startIndex + limit; // Índice final basado en el número de la página

        try {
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

                setHasMore(slicedExtinguishers.length === limit);
                setLoading(false)
            }
        } catch (error) {
            console.error("Error fetching extinguishers:", error);
        } finally {
            setLoading(false);
        }
    }, [page]);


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



    useEffect(() => {
        getExtinguishersAll();
    }, [getExtinguishersAll]);

    return {

        extinguishers,
        loading,
        visible,
        changevisiblestate,
        loadMoreExtinguishers,
        extinguishersData,
        loadMinisExtinguishers,
        searchExtinguisher,
        getExtinguishersAll,

    };
};
