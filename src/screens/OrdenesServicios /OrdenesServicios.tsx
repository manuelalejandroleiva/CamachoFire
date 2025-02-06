import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import Plus from '@/src/Icons/Plus'
import { ScrollView } from 'react-native-gesture-handler'
import { navigates } from '@/RootNavigation'



type estadotype = "-" | "PAGADA" | "ABIERTA"
interface Data {
    index: number
    name: string,
    cliente: string,
    sucursal: string,
    taller: string,
    extintores: number,
    estado: estadotype
}

const OrdenesServicios = () => {
    const { toggleDrawers } = useGoBack()


    const [data, setData] = useState<Data[]>([
        {
            index: 1,
            name: "OS24-####",
            cliente: "Público en general",
            sucursal: "Carlos Rivera",
            taller: "Taller Local Chihuahua",
            extintores: 2,
            estado: "-"
        },
        {
            index: 2,
            name: "OS23-1060",
            cliente: "Oxxo",
            sucursal: "Mirador",
            taller: "Taller Local Chihuahua",
            extintores: 2,
            estado: "PAGADA"
        },
        {
            index: 3,
            name: "OS24-0001",
            cliente: "Grupo Camacho",
            sucursal: "Protección Industrial",
            taller: "Taller Local Chihuahua",
            extintores: 3,
            estado: "ABIERTA"
        }
    ])



    const linkTag = (s: string) => {
        if (s === '-') navigates('OrdenServicioLotes')
        if (s === 'PAGADA') navigates('ReporteOrden', {
            start: false
        })
        if (s === 'ABIERTA') navigates('ReporteOrden', {
            start: true
        })


    }

    return (
        <><LayoutHeader
            text='Órdenes de servicio'
            leftIcon={<TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                <HamburguerMenu color='white' />
            </TouchableOpacity>}
            rightIcon={<TouchableOpacity style={tw`flex flex-row items-center justify-between pt-4`} onPress={()=>navigates('OrdenServicioProperties')}>
                <Plus />

            </TouchableOpacity>} /><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>


                {data.map(s => {
                    return (
                        <TouchableOpacity key={s.index} style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 pt-3 pb-4`}
                            onPress={() => linkTag(s.estado)}>


                            <View style={tw`flex  w-full items-start justify-start pt-2     `}>
                                <View style={tw`flex w-full flex-row items-start justify-start`}>
                                    <Text style={tw`text-lg text-[#707070] font-bold px-2`}>{s.name}</Text>
                                    <View style={tw`flex w-[220px] items-end justify-end`}>
                                        {s.estado === '-' ? <Image source={require('@/assets/img/bookmark.png')} /> :
                                            <Image source={require('@/assets/img/check.png')} />}


                                    </View>

                                </View>




                                <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> Cliente: </Text>

                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> {s.cliente}</Text>

                                </View>

                                <View style={tw`flex w-full flex-row items-center justify-start`}>
                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> Sucursal: </Text>

                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> {s.sucursal}</Text>


                                </View>
                                <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> Taller: </Text>

                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> {s.taller}</Text>


                                </View>
                                <View style={tw`flex w-full flex-row items-center justify-start`}>
                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> Extintores: </Text>

                                    <Text style={tw`text-gray-600 font-semibold text-lg `}>{s.extintores}</Text>


                                </View>
                                <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> Estado: </Text>

                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> {s.estado}</Text>


                                </View>


                            </View>




                        </TouchableOpacity>

                    )
                })}



            </ScrollView></>
    )
}

export default OrdenesServicios

const styles = StyleSheet.create({})