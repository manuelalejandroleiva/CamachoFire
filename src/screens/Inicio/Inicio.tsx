import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import { ScrollView } from 'react-native-gesture-handler'
import Subheader from '@/src/Layouts/LoginLayout/LayoutHeader/Subheader'
import ArrowSign from '@/src/Icons/ArrowSign'
import Cards from '@/src/Components/Cards/Cards'

import { colorpallet } from '@/src/Components/color/color'
import { navigates } from '@/RootNavigation'
import Bell from '@/src/Icons/Bell'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import useGoBack from '@/src/Hooks/GoBack'
import Person from '@/src/Icons/Person'
import { TokenData } from '@/src/Interfaces/AuthInterfaces'
import TokenService from '@/src/services/token.service'

const Inicio = () => {

    const { toggleDrawers } = useGoBack()
    const [token, setToken] = useState<TokenData>()


    const [directAccess, setDirectAccess] = useState([
        {

            id: 0,
            name: `CATÁLOGO DE CLIENTES`,
            image: <Person />,
            route: `CatalogoClientes`

        },
        {

            id: 1,
            name: `Ruta`,
            image: <ArrowSign color={'#1A5E9C'} />,
            route: `Ruta`

        },
        {
            id: 2,
            name: `Ordenes de Servicio`,
            image: <Image source={require('@/assets/img/Sheet.png')} />,
            route: 'Ordenes de Servicio'

        },
        {
            id: 3,
            name: `Reporte de Inspeccion`,
            image: <Image source={require('@/assets/img/Sheet.png')} />,
            route: `Almacén`

        },
        {
            id: 4,
            name: `Extintores de Prestamo`,
            image: <Image source={require('@/assets/img/fire_extinguisher.png')} />,

            route: `ExtintoresPrestamos`

        }, {
            id: 5,
            name: `Reporteador`,
            image: <Image source={require('@/assets/img/stats-chart.png')} />,
            route: `Reporteador`


        }])


    const getTOken = useCallback(async () => {
        const token = await TokenService.getFullToken()

        setToken(token as TokenData)
    }, [])

    useEffect(() => {
        getTOken()
    }, [getTOken])



    return (
        <><LayoutHeader

            text='Inicio'
            leftIcon={
                <TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                    <HamburguerMenu color='white' />
                </TouchableOpacity>
            }

            rightIcon={
                <TouchableOpacity style={tw`flex items-end justify-end`} onPress={() => navigates('Notificaciones')}>
                    <Bell color='white' />
                </TouchableOpacity>
            } />
            <Subheader msg={token?.msg} />
            <ScrollView scrollToOverflowEnabled contentContainerStyle={[tw`flex-grow-1 w-full items-center justify-start`, { zIndex: 2 }]}>

                <View style={[tw`flex-grow-1  w-full items-center justify-start border-t rounded-t-2xl `]}>
                    <View style={tw`flex w-full items-center justify-start pt-4 `}>
                        <Text style={tw`text-black font-bold text-lg`}> Accesos Directos</Text>

                    </View>

                    <View style={tw`flex w-full flex-row items-start justify-evenly flex-wrap pt-4 `}>
                        {directAccess.map((s, t) => {
                            return (
                                <View key={s.id} style={tw`flex my-4`}>
                                    <Cards image={s.image} name={s.name.toUpperCase()} type='Image' route={s.route} />
                                </View>
                            )
                        })}
                    </View>

                    <View style={tw`flex w-full items-center justify-between  `}>
                        <View style={tw`flex-grow-1 w-[350px] bg-white rounded-lg border-black shadow-lg gap-8`}>
                            <Text style={tw`text-black font-bold text-xl pt-2 px-2`}>Extintores Procesados</Text>

                            <View style={tw`flex flex-col w-full items-start justify-around pt-2 gap-4`}>
                                <View style={tw`flex flex-row w-full px-4`}>
                                    <View style={tw`flex w-1/2 items-start justify-center`}>
                                        <Text style={tw`font-bold text-lg`}>Inspecciones</Text>
                                    </View>

                                    <View style={tw`flex w-1/2 bg-[${colorpallet.orange}] items-center justify-center rounded-lg`}>
                                        <Text style={tw`text-white font-bold`}>10 extintores</Text>
                                    </View>
                                </View>
                                <View style={tw`flex flex-row w-full px-4`}>
                                    <View style={tw`flex w-1/2 items-start justify-center`}>
                                        <Text style={tw`font-bold text-lg`}>Instalaciones</Text>
                                    </View>

                                    <View style={tw`flex w-1/2 bg-[${colorpallet.orange}] items-center justify-center rounded-lg`}>
                                        <Text style={tw`text-white font-bold`}>0 extintores</Text>
                                    </View>
                                </View>
                                <View style={tw`flex flex-row w-full px-4`}>
                                    <View style={tw`flex w-1/2 items-start justify-center`}>
                                        <Text style={tw`font-bold text-lg`}>Recolecciones</Text>
                                    </View>

                                    <View style={tw`flex w-1/2 bg-[${colorpallet.orange}] items-center justify-center rounded-lg`}>
                                        <Text style={tw`text-white font-bold`}>15 extintores</Text>
                                    </View>
                                </View>
                                <View style={tw`flex flex-row w-full px-4`}>
                                    <View style={tw`flex w-1/2 items-start justify-center`}>
                                        <Text style={tw`font-bold text-lg`}>Entregas</Text>
                                    </View>

                                    <View style={tw`flex w-1/2 bg-[${colorpallet.orange}] items-center justify-center rounded-lg`}>
                                        <Text style={tw`text-white font-bold`}>8 extintores</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>



                </View>

            </ScrollView></>



    )
}

export default Inicio

const styles = StyleSheet.create({})