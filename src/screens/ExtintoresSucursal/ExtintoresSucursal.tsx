import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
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
import { ExtintorForm, ExtinguisherSucursalData } from '@/src/Interfaces/ExtinguisherInterface'
import { useAuth } from '@/src/Hooks/useAuth'
import { setClienteExtintor } from '@/src/Store/ClienteExtintor.store'
import { checkInternetConnection, convertToISO } from '@/lib/Outputs'
import { useSQLiteContext } from 'expo-sqlite'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import *  as schema from '@/db/schema'
import * as Animatable from 'react-native-animatable';
import FloatingButton from '@/src/Floating/Floating'
import { Modals } from '@/src/Components/Modal'
import TextInput from '@/src/Components/TextInput/TextInput'
import { useFieldControl } from '@/lib/Forms'
import { setRouteInternalDigital } from '@/src/Store/IntenalRoute.store'
import { setCamera } from '@/src/Store/Camera.store'
import { setRoute } from '@/src/Store/Route.store'
import { setRouteGeneral } from '@/src/Store/RouteAppsGeneral'
import { useClientes } from '@/src/Hooks/useClientes'
import ExtinguisherLayout from '@/src/Layouts/LoginLayout/LayoutHeader/ExtinguisherLayout'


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
    const [extinguishers, setExtinguishers] = useState<ExtinguisherSucursalData[]>();
    const [copyextinguishers, setcopyextinguishers] = useState<ExtinguisherSucursalData[]>();
    const { code } = useAppSelector((state: RootState) => state.RouteInternalSlice);
    const dispatch = useAppDispatch()
    const { syncronize, extinguisherErrors, cleanExtingisher, visible, loadingSincronize } = useExtinguisher()
    const db = useSQLiteContext()
    const router = useRoute()
    const { clientes } = useClientes()
    //@ts-ignore


    const dri = drizzle(db, { schema })

    const { idCLiente, officeId } = useAppSelector((state: RootState) => state.ClienteExtintor);
    const { counter } = useAppSelector((state: RootState) => state.ClienteStore);

    const {
        sucursales } = useAppSelector((state: RootState) => state.ClienteStore);
    // const { loadMoreExtinguishers } = useExtinguisher(idCLiente as number, officeId as number)

    const [loading, setLoading] = useState<boolean>(false)
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [page, setPage] = useState<number>(1)


    const search = {
        search: useFieldControl<string>("")
    }


    const getExtinguishers = useCallback(async () => {
        setLoading(true);
        const limit = 100; // Número de clientes por página
        const startIndex = (page - 1) * limit; // Índice de inicio basado en el número de la página
        const endIndex = startIndex + limit; // Índice final basado en el número de la página
        const isconnec = await checkInternetConnection();
        try {
            if (isconnec) {
                const response = (await ExtinguisherService.getExtinguishersbySucursal(idCLiente as number, officeId as number))?.data; // Obtén todos los clientes
                const fetchedExtinguishers = response;
                if (fetchedExtinguishers?.length === 0) {
                    setExtinguishers([]); // No hay extintores
                    setcopyextinguishers([]); // No hay copias de extintores
                } else {
                    setExtinguishers(fetchedExtinguishers); // Si hay, asignamos los extintores
                    setcopyextinguishers(fetchedExtinguishers); // Y las copias también
                }

                // Establecer un indicador de si hay más elementos para cargar
                //@ts-ignore
                setHasMore(fetchedExtinguishers?.length > endIndex);

                dispatch(setClienteExtintor({ cantidad: fetchedExtinguishers?.length }));
            } else {
                const existingClients = (await dri.query.ExtintoresSucursalesTable.findMany({}))
                    .filter(x => x.idOffice === officeId && x.idCliente === idCLiente);

                //@ts-ignore
                const transformed: ExtinguisherSucursalData[] = existingClients.map(item => ({
                    id: item.id,
                    tag: item.tag,
                    manufacturingDate: new Date(item.fechamanufactura.replace(/\//g, "-")),
                    clientFolio: item.folio,
                    clientLocation: item.ubicacion,
                    aditionalComment: item.comentarios,
                    lastMaintenance: new Date(item.ultimo_mantenimiento),
                    lastRecharge: new Date(item.ultima_recarga),
                    id_extintor: item.id_extintor,
                    phDates: item.ph,
                    description: item.description,
                    status: 1,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    deletedAt: null,
                    client: idCLiente,
                    office: officeId,
                    extinguishers: null,
                    Extinguisherlabel: null,
                    employee: null
                }));

                

                if (existingClients?.length === 0) {
                    setExtinguishers([]);
                    setcopyextinguishers([]);
                } else {
                    setExtinguishers(prev => {
                        const safePrev = prev ?? [];
                        const updatedMap = new Map(safePrev.map(e => [e.id, e]));

                        transformed.forEach(e => {
                            updatedMap.set(e.id, e); // reemplaza si ya existe
                        });

                        return Array.from(updatedMap.values());
                    });

                    setcopyextinguishers(prev => {
                        const safePrev = prev ?? [];
                        const updatedMap = new Map(safePrev.map(e => [e.id, e]));

                        transformed.forEach(e => {
                            updatedMap.set(e.id, e);
                        });

                        return Array.from(updatedMap.values());
                    });
                }

                setHasMore(false);

            }
        } catch (error) {
            console.log("Error fetching extinguishers:", error);
        } finally {
            setLoading(false);
        }
    }, [officeId, counter, db, page]); // Agregar "page" al hook useCallback para asegurar que se actualice


    useEffect(() => {

        getExtinguishers()
    }, [getExtinguishers])

    const searchExtintor = useCallback(async (extintor: string) => {
        const trimmed = extintor.trim().toLowerCase();
        const check = await checkInternetConnection();
        if (check) {
            if (trimmed.length > 0) {
                const finder = copyextinguishers?.filter(x =>
                    x.extinguisherLabel?.code?.toLowerCase().includes(trimmed) ||
                    x.clientLocation.toLowerCase().includes(trimmed)
                );
                if (finder) setExtinguishers(finder);
            } else {
                setExtinguishers([...copyextinguishers as ExtinguisherSucursalData[]]);
            }
        }
    }, [copyextinguishers]);



    useEffect(() => {
        searchExtintor(search.search.value);
    }, [search.search.value, searchExtintor]);



    const excecutesearch = useCallback(async () => {
        if (code && code.length > 0) {
            const foundCode = [...code].reverse().find(s => s.name === "EXT_SUCU")?.code;
            search.search.handleInputValue(foundCode as string);

        }
    }, [code])


    useEffect(() => {
        excecutesearch()
    }, [code]);






    const navigationRoute = async (s: ExtinguisherSucursalData) => {



        dispatch(setRouteGeneral({
            route: s.extinguisherLabel?.code as string,
            id: s.id,
            instance: s
        }))
        navigates('Extintor')

    }








    return (
        <><LayoutHeader
            text={`Extintores en sucursal`}
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>}
            rightIcon={<TouchableOpacity onPress={() => {
                dispatch(setCamera({ active: false, start_native: true }))
                navigates('NewExtinguisher', {
                    start: "blank"
                })
            }} style={tw`flex pt-4`}>
                <Plus />

            </TouchableOpacity>} />



            <View style={tw`flex flex-row  w-full items-center justify-evenly  border-b-1`}>
                <TextInput style={tw`bg-${colorpallet.secondary} w-[280px] px-4 mx-4 `} placeholder='Buscar Extintor'
                    value={search.search.value} onChangeText={(s) => search.search.handleInputValue(s)}// Muestra el primer código escaneado
                />
                <TouchableOpacity style={tw`flex w-[45px] h-[45px] bg-white rounded-lg border items-center justify-center   `}
                    onPress={() => {
                        dispatch(setCamera({ active: true }))
                        dispatch(setRouteInternalDigital({ route: 'ExtintoresSucursal', name: 'EXT_SUCU' }))

                        navigates('Qrcode', {
                            start: "blank"
                        });
                    }}>
                    <Image source={require('@/assets/img/qr_code_scanner.png')} />

                </TouchableOpacity>
            </View>

            <ExtinguisherLayout
                onpress={syncronize}
                extinguishers={extinguishers}>
                {
                    !loading && extinguishers && extinguishers?.length > 0 ? (
                        extinguishers.map((s: ExtinguisherSucursalData, index: number) => {
                            const phDatesArray = Array.isArray(s.phDates) ? s.phDates : JSON.parse(s.phDates);
                            const lastPhDate = phDatesArray[phDatesArray.length - 1];
                            const sucursal = sucursales?.find(x => x.id == officeId)
                            const clientesse = clientes.find(x => x.client_id == idCLiente)?.comercialName
                            return (
                                <TouchableOpacity key={`${s.id ?? 'key'}_${index}`} style={tw`flex w-[350px] bg-white rounded-lg items-center justify-start my-2 mb-2`}
                                    onPress={() => navigationRoute(s)} >
                                    <View style={tw`flex flex-row w-full items-start justify-start pt-2`}>
                                        <View style={tw`flex w-[250px] px-4`}>
                                            <Text style={tw` text-black font-bold text-md uppercase`}>{s.extinguisherLabel?.code || s.tag}</Text>
                                        </View>
                                    </View>

                                    <View style={tw`flex w-full items-start justify-start px-4 flex-wrap my-1 mb-2 `}>



                                        <Text style={tw`text-black  text-md`}>Cliente: {s.client?.comercialName || clientesse}</Text>
                                        <Text style={tw`text-black  text-md`}>Sucursal: {s.office?.companyName || sucursal?.companyName}</Text>
                                        <Text style={tw`text-black  text-md`}>Extintor: {s.extinguisher?.description || s.description}</Text>

                                        <Text style={tw`text-black  text-md`}>
                                            Ubicación:: {s.location || s.clientLocation}
                                        </Text>

                                        <Text style={tw`text-black  text-md`}>
                                            Último servicio:
                                            {s.lastService}
                                        </Text>
                                        <Text style={tw`text-black  text-md`}>
                                            Fecha de  Último servicio:
                                            {convertToISO((s.lastMaintenance instanceof Date ? s.lastMaintenance.toISOString() : s.lastMaintenance))}
                                        </Text>
                                        <Text style={tw`text-black  text-md`}>
                                            Fecha de Última PH:
                                            {lastPhDate ? convertToISO(lastPhDate || lastPhDate[0]) : 'N/A'}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            );
                        })
                    ) : extinguishers?.length === 0 && !loading && !hasMore ? (
                        <View style={tw`flex-1 w-full h-full items-center justify-center`}>
                            <Text style={tw` text-[${colorpallet.gray}] text-lg mt-4`}>No hay extintores disponibles</Text>
                        </View>
                    ) : (
                        <View style={tw`flex-1 w-full h-full items-center justify-center`}>
                            <ActivityIndicator size="large" color={colorpallet.blue_orange} />
                            <Text style={tw`font-bold text-lg mt-4`}>Cargando extinguidores</Text>
                        </View>
                    )
                }
            </ExtinguisherLayout>

            <Modals heigt='80' stateappear={visible}  >
                <View style={tw`flex w-full flex-row h-[40px] items-start justify-start  border-b border-b-[${colorpallet.blue}]`} >
                    <View style={tw`flex w-['450px'] items-center justify-around pt-4`}>
                        <Text style={tw`font-bold text-lg`}>Errores a la hora de sincronizar</Text>
                    </View>


                    <TouchableOpacity style={tw`flex w-[100px] items-end justify-end pt-2`} onPress={cleanExtingisher}>
                        <Text style={tw`text-gray-400 text-lg font-bold  `}>
                            Cerrar
                        </Text>

                    </TouchableOpacity>
                </View>
                {!loadingSincronize ? <Animatable.View animation="bounceIn" duration={600}>
                    <ScrollView contentContainerStyle={tw`flex w-full items-center justify-between pt-4`} >
                        {Object.entries(extinguisherErrors).map(([code, message]) => (
                            <View key={code} style={{ marginBottom: 8 }}>
                                <Text style={{ fontWeight: 'bold', color: 'red' }}>{code}:</Text>
                                <Text>{message}</Text>
                            </View>
                        ))}
                    </ScrollView>



                </Animatable.View> : <View style={tw`flex-grow-1 w-full h-full items-center justify-center`}>
                    <ActivityIndicator size="large" color={colorpallet.blue_orange} />
                    <Text style={tw`font-bold text-lg mt-4`}>Cargando Errores</Text>
                </View>}


            </Modals>
        </>
    )
}

export default ExtintoresSucursal

const styles = StyleSheet.create({})