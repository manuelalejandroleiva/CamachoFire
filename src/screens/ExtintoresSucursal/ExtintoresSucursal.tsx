import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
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
import { useAppSelector } from '@/src/Store/hooks'
import { navigates } from '@/RootNavigation'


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

    const { idCLiente,officeId } = useAppSelector((state: RootState) => state.ClienteExtintor);
    const { extinguishers, loadMoreExtinguishers } = useExtinguisher(officeId as number)
    return (
        <><LayoutHeader
            text={`Extintores en sucursal`}
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>}
            rightIcon={<TouchableOpacity onPress={() => navigates('NewExtinguisher')} style={tw`flex pt-4`}>
                <Plus />

            </TouchableOpacity>} />
            <ScrollView
                nestedScrollEnabled
                contentContainerStyle={tw`flex w-full items-center justify-between`}
                onScrollEndDrag={() => loadMoreExtinguishers()}
            >


                {extinguishers && extinguishers.length > 0 ? (
                    extinguishers.map((s: any, index: number) => {
                        return (
                            <TouchableOpacity key={s.id ?? index} style={tw`flex w-[350px] bg-white rounded-lg items-center justify-start my-4`} onPress={() => { }} >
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
                                        Fecha de último servicio: {s.fecha_lastservice ? new Date(s.fecha_lastservice).toLocaleDateString() : 'N/A'}
                                    </Text>

                                    {/* Condicional para mostrar la fecha de última PH */}
                                    <Text style={tw`text-gray-600 font-semibold text-lg`}>
                                        Fecha de última PH: {s.fecha_lastPh ? new Date(s.fecha_lastPh).toLocaleDateString() : 'N/A'}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        );
                    })
                ) : (
                    <View style={tw`flex-grow-1 w-full h-full items-center justify-center`}>
                        <Text style={tw` text-[${colorpallet.gray}] text-lg mt-4`}>No hay extintores disponibles</Text>
                    </View>
                )}





            </ScrollView></>
    )
}

export default ExtintoresSucursal

const styles = StyleSheet.create({})