import { useEffect, useState, useCallback } from "react";
import ExtinguisherService from '@/src/services/Extinguisher.service'
import { CompanyData } from "../Interfaces/ClientInterface";
import { useRoute } from "@react-navigation/native";
import { Extinguisher, ExtinguisherData } from "../Interfaces/ExtinguisherInterface";

export const useExtinguisher = (sucursal: number) => {
    const [extinguishers, setExtinguishers] = useState<any[]>([]);
    const [copyextinguishers, setcopyextinguishers] = useState<any[]>([]);

    const [extinguishersData,setExtinguisherData]=useState<ExtinguisherData[]>([])
    const [copyextinguishersData, setcopyextinguishersData] = useState<ExtinguisherData[]>([]);

    const [loading, setLoading] = useState<boolean>(false);
    const [page, setPage] = useState<number>(1);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const route = useRoute();

    //Get all the clients with limit
    const getExtinguishers = useCallback(async () => {
        setLoading(true);
        const limit = 10; // Número de clientes por página
        const startIndex = (page - 1) * limit; // Índice de inicio basado en el número de la página
        const endIndex = startIndex + limit; // Índice final basado en el número de la página

        try {
            const response = await ExtinguisherService.getExtinguishersbySucursal(sucursal); // Obtén todos los clientes
            const fetchedExtinguishers = response?.data; // Suponiendo que `data.data` contiene el array de clientes

            if (fetchedExtinguishers) {
                const slicedExtinguishers = fetchedExtinguishers.slice(startIndex, endIndex); // Obtén el rango específico de clientes
                setExtinguishers(prevextinguishers => [...prevextinguishers, ...slicedExtinguishers as any[]]);
                setcopyextinguishers(prevCopyExtinguisher => [...prevCopyExtinguisher, ...slicedExtinguishers as any[]]);
                setHasMore(slicedExtinguishers.length > 0);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error fetching extinguishers:", error);
            setLoading(false);
        }
    }, [route, page]);





    const getExtinguishersAll = useCallback(async () => {
        setLoading(true);
        const limit = 10; // Número de clientes por página
        const startIndex = (page - 1) * limit; // Índice de inicio basado en el número de la página
        const endIndex = startIndex + limit; // Índice final basado en el número de la página

        try {
            const response = await ExtinguisherService.getExtinguishers(); // Obtén todos los clientes
            const fetchedExtinguishers = response?.data; // Suponiendo que `data.data` contiene el array de clientes

            if (fetchedExtinguishers) {
                const slicedExtinguishers = fetchedExtinguishers.slice(startIndex, endIndex); // Obtén el rango específico de clientes
                setExtinguisherData(prevextinguishers => [...prevextinguishers, ...slicedExtinguishers as any[]]);
                setcopyextinguishersData(prevCopyExtinguisher => [...prevCopyExtinguisher, ...slicedExtinguishers as any[]]);
                setHasMore(slicedExtinguishers.length > 0);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error fetching extinguishers:", error);
            setLoading(false);
        }
    }, [route, page]);






    // Load more clients when reaching the bottom of the list
    const loadMoreExtinguishers = () => {
        if (hasMore) {
            setPage(prevPage => prevPage + 1);
        }
    };



    useEffect(() => {
        getExtinguishersAll();
    }, [getExtinguishersAll, page]);

    return { getExtinguishers, extinguishers, loading, loadMoreExtinguishers,extinguishersData,getExtinguishersAll };
};
