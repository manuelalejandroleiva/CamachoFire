import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import { useAppDispatch } from '@/src/Store/hooks'
import { setRouteGeneral } from '@/src/Store/RouteAppsGeneral'
import { navigates } from '@/RootNavigation'
import GestureRecognizer from 'react-native-swipe-gestures';
import { useRoutes } from '@/src/Hooks/useRoutes'
import { Rutas_interface } from '@/src/Interfaces/Rutas'

interface Data {
    id: number,
    name: string,
    date: string,
    amountsucursales: number,
    routetype: string,
    taller: string,
    state: string
}

const RutasGenerales = () => {
    const { toggleDrawers } = useGoBack()
    const { routes }= useRoutes()

    const dispatch = useAppDispatch()

    

    const saveStoreRoute = (s: Rutas_interface) => {
        dispatch(setRouteGeneral({ id: s.id, route: s.name }))
        navigates('RutasAccion')

    }




    return (
        <><LayoutHeader
            text='Rutas'
            leftIcon={<TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                <HamburguerMenu color='white' />
            </TouchableOpacity>} /><ScrollView contentContainerStyle={tw`flex w-full  items-center justify-start`}>

                {routes?.map(s => {
                    // const color = s.state === 'finalizada' ? `bg-red-200` : s.state == 'iniciada' ? `bg-green-200` : `bg-gray-200`
                    // const textcolor = s.state === 'finalizada' ? `text-red-600` : s.state == 'iniciada' ? `text-green-200` : `text-gray-200`
                    return (
                        <GestureRecognizer key={s.id} onSwipeLeft={s => alert('Swipedleft')}  >
                            <TouchableOpacity style={tw`flex w-[350px]  bg-white rounded-lg items-center justify-start my-2  `} onPress={()=> saveStoreRoute(s)} >
                                <View style={tw`flex flex-row w-full items-start justify-start pt-2`}>
                                    <View style={tw`flex w-[250px]   px-4 `}>
                                        <Text style={tw`font-bold text-gray-600 text-lg uppercase`}>{s.name}</Text>

                                    </View>
                                    {/* <TouchableOpacity style={tw`flex ${color}  items-end justify-end px-[4] `} onPress={() => { }}>

                                        <Text style={tw`uppercase ${textcolor} `}> {s.state} </Text>
                                    </TouchableOpacity> */}


                                </View>

                                <View style={tw`flex w-full items-start justify-start px-4 flex-wrap`}>
                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> Fecha: {new Date(s.fecha).toLocaleDateString('es-ES')}</Text>
                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> Sucursales a visitar: {s.offices_visit}</Text>
                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> Tipo de Ruta: {s.route_type}</Text>
                                    <Text style={tw`text-gray-600 font-semibold text-lg `}> Taller : {s.taller}</Text>



                                </View>






                            </TouchableOpacity>
                        </GestureRecognizer>

                    )
                })}


            </ScrollView></>
    )
}

export default RutasGenerales

const styles = StyleSheet.create({})