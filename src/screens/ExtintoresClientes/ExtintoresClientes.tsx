import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import Tabs from '@/src/Components/Tabs/tabs'
import { ScrollView } from 'react-native-gesture-handler'
import TextInput from '@/src/Components/TextInput/TextInput'
import { colorpallet } from '@/src/Components/color/color'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { setRouteGeneral } from '@/src/Store/RouteAppsGeneral'
import { navigates } from '@/RootNavigation'
import { setRoute } from '@/src/Store/Route.store'
import { setRouteInternalDigital } from '@/src/Store/IntenalRoute.store'
import { RootState } from '@/src/Store/store'
import { setCamera } from '@/src/Store/Camera.store'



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

const ExtintoresClientes = () => {
    const { handlegoBack } = useGoBack()
    const dispatch = useAppDispatch()
    const { code } = useAppSelector((state: RootState) => state.RouteInternalSlice);
    const [data, setData] = useState<Data[]>([

        {
            id: 1,
            name: "EXT23-000001",
            extintor: "EXTINTOR PQS ABC CAP 4.5 KG",
            location: 'Oficina del departamento de ventas',
            prestamo_date: new Date(1, 5, 2023),
            // ultimoservicio: 'Mantenimiento',
            // fecha_lastservice: new Date(25, 5, 2023),
            // fecha_lastPh: new Date(1, 5, 2019),
            type: 'P'
        },
        {
            id: 2,
            name: "EXT23-000001",
            extintor: "EXTINTOR PQS ABC CAP 4.5 KG",
            location: 'Oficina del departamento de ventas',
            prestamo_date: new Date(1, 5, 2023),
            ultimoservicio: 'Mantenimiento',
            fecha_lastservice: new Date(25, 5, 2023),
            fecha_lastPh: new Date(1, 5, 2019),
            type: 'C'
        },


    ])

    const navigatesRouteDetallesExtintor = (s: Data) => {
        dispatch(setRouteGeneral({ id: s.id, route: s.name }))
        navigates('ExtintoresClienteDetalles')
    }
    const showCliente = () => {
        return (
            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex-grow-1 w-full items-center justify-between`}>
                <View style={tw`flex flex-row  items-center justify-around px-8 border-b-1`}>
                    <TextInput
                        style={tw`bg-${colorpallet.secondary} w-[290px] px-4 mx-4 `}
                        placeholder='Buscar Extintor'
                        value={code && code.length > 0 ? [...code].reverse().find(s => s.name === "Cliente")?.code as string : ''} // Muestra el primer código escaneado
                    />
                    <TouchableOpacity
                        style={tw`flex w-[45px] h-[45px] bg-white rounded-lg items-center justify-center pt-2 `}
                        onPress={() => {
                            // dispatch(setDynamicCode({ name: "Cliente", route: 'ExtintoresCliente'}));
                            dispatch(setCamera({ active: true }))
                            dispatch(setRouteInternalDigital({ route: 'ExtintoresCliente', name: 'Cliente' }

                            ))

                            navigates('Qrcode');
                        }}>
                        <Image source={require('@/assets/img/qr_code_scanner.png')} />
                    </TouchableOpacity>
                </View>

                <View style={tw`flex-1 w-full px-2 px-6`}>
                    <Text style={tw`text-gray-400`}>Total de extintores: {data.filter(x => x.type === 'C').length}</Text>
                </View>

                <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex-grow-1 w-full items-center justify-between pt-4`}>
                    {data.filter(x => x.type === 'C').map(s => {
                        return (
                            <TouchableOpacity key={s.id} style={tw`flex w-[350px] bg-white rounded-lg items-center justify-start my-4`} onPress={() => navigatesRouteDetallesExtintor(s)}>
                                <View style={tw`flex flex-row w-full items-start justify-start pt-2`}>
                                    <View style={tw`flex w-[250px] px-4`}>
                                        <Text style={tw`font-bold text-gray-600 text-lg uppercase`}>{s.name}</Text>
                                    </View>
                                </View>

                                <View style={tw`flex w-full items-start justify-start px-4 flex-wrap`}>
                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>Extintor: {s.extintor}</Text>
                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>Ubicacion: {s.location}</Text>
                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>Ultimo servicio: {s.ultimoservicio}</Text>

                                    {/* Condicional para mostrar la fecha de último servicio */}
                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>
                                        Fecha de último servicio: {s.fecha_lastservice ? s.fecha_lastservice.toLocaleDateString() : 'N/A'}
                                    </Text>

                                    {/* Condicional para mostrar la fecha de última PH */}
                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>
                                        Fecha de última PH: {s.fecha_lastPh ? s.fecha_lastPh.toLocaleDateString() : 'N/A'}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </ScrollView>
        )
    };


    const showPrestamo = () => {


        return (
            < ScrollView nestedScrollEnabled contentContainerStyle={tw`flex-grow-1 w-full items-center justify-between`}>
                <><View style={tw`flex flex-row  items-center justify-around px-8 border-b-1`}>
                    <TextInput style={tw`bg-${colorpallet.secondary} w-[290px] px-4 mx-4 `} placeholder='Buscar Extintor'
                        value={code && code.length > 0 ? [...code].reverse().find(s => s.name === "Prestamo")?.code ?? '' : ''} />

                    <TouchableOpacity style={tw`flex w-[45px] h-[45px] bg-white rounded-lg items-center justify-center pt-2 `} onPress={() => {
                        dispatch(setRouteInternalDigital({ route: "ExtintoresCliente", name: 'Prestamo' }))
                        dispatch(setCamera({ active: true }))
                        navigates('Qrcode')
                    }}>
                        <Image source={require('@/assets/img/qr_code_scanner.png')} />

                    </TouchableOpacity>
                </View><View style={tw`flex-1 w-full   px-2 px-6 `}>
                        <Text style={tw`text-gray-400`}>Total de extintores:3</Text>


                    </View><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex-grow-1 w-full  items-center justify-between pt-4`}>
                        {data.filter(x => x.type === 'P').map(s => {
                            return (
                                <TouchableOpacity key={s.id} style={tw`flex w-[350px] bg-white rounded-lg items-center justify-start my-4`} onPress={() => navigatesRouteDetallesExtintor(s)}>
                                    <View style={tw`flex flex-row w-full items-start justify-start pt-2`}>
                                        <View style={tw`flex w-[250px] px-4`}>
                                            <Text style={tw`font-bold text-gray-600 text-lg uppercase`}>{s.name}</Text>
                                        </View>
                                    </View>

                                    <View style={tw`flex w-full items-start justify-start px-4 flex-wrap`}>
                                        <Text style={tw`text-gray-600 font-semibold text-lg`}>Extintor: {s.extintor}</Text>
                                        <Text style={tw`text-gray-600 font-semibold text-lg`}>Ubicacion: {s.location}</Text>
                                        <Text style={tw`text-gray-600 font-semibold text-lg`}>Fecha de Prestamo: {s.prestamo_date?.toLocaleDateString()}</Text>

                                    </View>
                                </TouchableOpacity>
                            )
                        })}



                    </ScrollView></>


            </ScrollView>
        )
    }
    return (
        <><LayoutHeader
            text='Extintores de cliente'
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} />
            <Tabs
                routes={[
                    { key: 'first', title: 'CLIENTE' },
                    { key: 'second', title: 'PRESTAMOS' },
                ]}
                firstRoute={showCliente}
                secondRoute={showPrestamo} /></>
    )
}

export default ExtintoresClientes

const styles = StyleSheet.create({})