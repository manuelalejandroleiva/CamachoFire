import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import Plus from '@/src/Icons/Plus'
import { ScrollView } from 'react-native-gesture-handler'
import { useExtinguisher } from '@/src/Hooks/useExtinguisher'
import { useRoute } from '@react-navigation/native'
import { colorpallet } from '@/src/Components/color/color'
import { RootState } from '@/src/Store/store'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { navigates } from '@/RootNavigation'
import ExtinguisherService from '@/src/services/Extinguisher.service'
import { ExtinguisherSucursalData, ExtintorForm } from '@/src/Interfaces/ExtinguisherInterface'
import { useAuth } from '@/src/Hooks/useAuth'
import { setClienteExtintor } from '@/src/Store/ClienteExtintor.store'
import { checkInternetConnection } from '@/lib/Outputs'
import { useSQLiteContext } from 'expo-sqlite'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import *  as schema from '@/db/schema'
import FloatingButton from '@/src/Floating/Floating'
import { Modals } from '@/src/Components/Modal'


interface Data {
    id: number
    name: string,
    extintor: string,
    location: string,
    ultimoservicio?: string,
    fecha_lastservice?: Date,
    fecha_lastPh?: Date,
    type?: 'C' | 'P',
    prestamo_date?: Date,

}

const ExtintoresSucursal = () => {
    const { handlegoBack } = useGoBack()
    const [extinguishers, setExtinguishers] = useState<ExtinguisherSucursalData[]>([]);
    const [copyextinguishers, setcopyextinguishers] = useState<ExtinguisherSucursalData[]>([]);
    const dispatch = useAppDispatch()
    const { syncronize, extinguisherErrors } = useExtinguisher()
    const db = useSQLiteContext()

    const dri = drizzle(db, { schema })

    const { idCLiente, officeId } = useAppSelector((state: RootState) => state.ClienteExtintor);
    const { counter } = useAppSelector((state: RootState) => state.ClienteStore);
    // const { loadMoreExtinguishers } = useExtinguisher(idCLiente as number, officeId as number)

    const [loading, setLoading] = useState<boolean>(false)
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [page, setPage] = useState<number>(1)


    const getExtinguishers = useCallback(async () => {
        setLoading(true);
        const limit = 10; // Número de clientes por página
        const startIndex = (page - 1) * limit; // Índice de inicio basado en el número de la página
        const endIndex = startIndex + limit; // Índice final basado en el número de la página
        const isconnec = await checkInternetConnection()

        try {
            if (isconnec) {
                const response = (await ExtinguisherService.getExtinguishersbySucursal(idCLiente as number, officeId as number))?.data; // Obtén todos los clientes

                const fetchedExtinguishers = response;
                const slicedExtinguishers = fetchedExtinguishers?.slice(startIndex, endIndex);

                if (fetchedExtinguishers?.length === 0) {
                    setExtinguishers([]);
                    setcopyextinguishers([]);
                } else if (fetchedExtinguishers && fetchedExtinguishers) {

                    setExtinguishers(fetchedExtinguishers as ExtinguisherSucursalData[]);
                    setcopyextinguishers(fetchedExtinguishers as ExtinguisherSucursalData[]);
                }
                setHasMore(slicedExtinguishers?.length === limit); // Comprueba si hay más datos para cargar

                dispatch(setClienteExtintor({ cantidad: extinguishers.length }))
                setLoading(false);

            } else {

                const existingClients = await (await dri.query.ExtintoresSucursalesTable.findMany({})).filter(x => x.idOffice === officeId && x.idCliente === idCLiente)

                //@ts-ignore
                const transformed: ExtinguisherSucursalData[] = existingClients.map(item => ({
                    id: item.id,
                    tag: item.tag,

                    manufacturingDate: new Date(item.fechamanufactura),
                    clientFolio: item.folio,
                    clientLocation: item.ubicacion,
                    aditionalComment: item.comentarios,
                    lastMaintenance: new Date(item.ultimo_mantenimiento),
                    lastRecharge: new Date(item.ultima_recarga),
                    phDates: item.ph,
                    status: 1, // Puedes ajustar este valor según lógica de negocio
                    createdAt: new Date(), // O reemplazar con fecha real si está disponible
                    updatedAt: new Date(),
                    deletedAt: null,
                    client: idCLiente,              // Puedes reemplazar con lógica que relacione item.idCliente
                    office: officeId,              // idem con item.idOffice
                    extinguishers: null,
                    Extinguisherlabel: null,
                    employee: null
                }));

                if (existingClients?.length === 0) {
                    setExtinguishers([]);
                    setcopyextinguishers([]);
                } else if (existingClients && existingClients) {

                    setExtinguishers(transformed as ExtinguisherSucursalData[]);
                    setcopyextinguishers(transformed as ExtinguisherSucursalData[]);
                }


                dispatch(setClienteExtintor({ cantidad: extinguishers.length }))
                setLoading(false);
            }

        } catch (error) {
            console.log("Error fetching extinguishers:", error);
        } finally {
            setLoading(false);
        }
    }, [officeId, page, counter, db]);

    useEffect(() => {
        getExtinguishers()
    }, [getExtinguishers])

    const loadMoreExtinguishers = () => {
        if (hasMore) {
            setPage(prevPage => prevPage + 1);
        }
    };






    return (
        <><LayoutHeader
            text={`Extintores en sucursal`}
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>}
            rightIcon={<TouchableOpacity onPress={() => navigates('NewExtinguisher', {
                start: true
            })} style={tw`flex pt-4`}>
                <Plus />

            </TouchableOpacity>} />

            <ScrollView
                nestedScrollEnabled
                contentContainerStyle={tw`flex w-full items-center justify-between`}
                onScrollEndDrag={loadMoreExtinguishers}

            >
                {!loading && extinguishers.length > 0 ? (
                    extinguishers.map((s: ExtinguisherSucursalData, index: number) => {
                        const phDatesArray = s.phDates;
                        const lastPhDate = phDatesArray[phDatesArray.length - 1];

                        return (
                            <TouchableOpacity key={`${s.id ?? 'key'}_${index}`} style={tw`flex w-[350px] bg-white rounded-lg items-center justify-start my-4`} onPress={() => { }} >
                                <View style={tw`flex flex-row w-full items-start justify-start pt-2`}>
                                    <View style={tw`flex w-[250px] px-4`}>
                                        <Text style={tw`font-bold text-gray-600 text-lg uppercase`}>{s.client?.comercialName}</Text>
                                    </View>
                                </View>

                                <View style={tw`flex w-full items-start justify-start px-4 flex-wrap`}>
                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>Extintor: {s.extinguishers?.description || s.tag}</Text>
                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>Ubicacion: {s.clientLocation}</Text>

                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>
                                        Fecha de último servicio: {s.lastMaintenance ? new Date(s.lastMaintenance).toLocaleDateString() : 'N/A'}
                                    </Text>

                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>
                                        Fecha de última PH: {s.phDates ? new Date(lastPhDate).toLocaleDateString() : 'N/A'}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        );
                    })
                ) : extinguishers.length === 0 ? (
                    <View style={tw`flex-grow-1 w-full h-full items-center justify-center`}>
                        <Text style={tw` text-[${colorpallet.gray}] text-lg mt-4`}>No hay extintores disponibles</Text>
                    </View>
                ) : (
                    <View style={tw`flex-grow-1 w-full h-full items-center justify-center`}>
                        <ActivityIndicator size="large" color="#0000ff" />
                        <Text style={tw`font-bold text-lg mt-4`}>Cargando extinguidores</Text>
                    </View>
                )}
            </ScrollView>
            <FloatingButton text='PUSH' onPress={syncronize} />

            <Modals heigt='120' stateappear={Object.entries(extinguisherErrors).length > 0}  >
                <ScrollView >
                    {Object.entries(extinguisherErrors).map(([code, message]) => (
                        <View key={code} style={{ marginBottom: 8 }}>
                            <Text style={{ fontWeight: 'bold' }}>{code}:</Text>
                            <Text>{message}</Text>
                        </View>
                    ))}
                </ScrollView>








            </Modals>
        </>
    )
}

export default ExtintoresSucursal

const styles = StyleSheet.create({})