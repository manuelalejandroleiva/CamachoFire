import { useEffect, useState, useCallback } from "react";
import ExtinguisherService from '@/src/services/Extinguisher.service'
import { CompanyData } from "../Interfaces/ClientInterface";
import { useRoute } from "@react-navigation/native";
import { Extinguisher, ExtinguisherData, ExtinguisherSucursalData, ExtintorForm } from "../Interfaces/ExtinguisherInterface";
import { useAppDispatch, useAppSelector } from "../Store/hooks";
import { setClienteExtintor } from "../Store/ClienteExtintor.store";
import { RootState } from "../Store/store";
import useGoBack from "./GoBack";
import { useAuth } from "./useAuth";
import { navigates } from "@/RootNavigation";

export const useExtinguisher = (sucursal?: number, office?: number) => {
    const [extinguishers, setExtinguishers] = useState<ExtinguisherSucursalData[]>([]);
    const [copyextinguishers, setcopyextinguishers] = useState<ExtinguisherSucursalData[]>([]);
    
    const { showToast } = useAuth()

    const [extinguishersData, setExtinguisherData] = useState<ExtinguisherData[]>([])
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
            const response = (await ExtinguisherService.getExtinguishersbySucursal(sucursal as number, office as number))?.data; // Obtén todos los clientes
            const fetchedExtinguishers = response; 
            const slicedExtinguishers = fetchedExtinguishers?.slice(startIndex, endIndex); 
    
            if (fetchedExtinguishers?.length === 0) {
                setExtinguishers([]); 
                setcopyextinguishers([]);
            } else if (slicedExtinguishers && slicedExtinguishers.length > 0) {
                setExtinguishers(prev => [...prev, ...slicedExtinguishers as ExtinguisherSucursalData[]]);
                setcopyextinguishers(prev => [...prev, ...slicedExtinguishers as ExtinguisherSucursalData[]]);
            }
    
            setHasMore(slicedExtinguishers?.length === limit); // Comprueba si hay más datos para cargar
            setLoading(false)
        } catch (error) {
            console.error("Error fetching extinguishers:", error);
        } finally {
            setLoading(false);
        }
    }, [office, page]);
    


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


    const postExtinguishers = async (data: ExtintorForm) => {
        try {
            const request = await ExtinguisherService.postExtinguishers(data);

            if (request) {
                showToast(request, 'primary');
                navigates('ExtintoresSucursal');
            } else {
                showToast(request.msg, 'danger');
            }
        } catch (error) {
            console.error('Error posteando los extinguishers:', error);
            showToast('Un error ocurrio', 'danger');
        }
    };





    useEffect(() => {
        getExtinguishersAll();
        getExtinguishers()
    }, [getExtinguishersAll, page, getExtinguishers]);

    return {
        getExtinguishers,
        extinguishers,
        loading,
        loadMoreExtinguishers,
        extinguishersData,
        getExtinguishersAll,
        postExtinguishers
    };
};
