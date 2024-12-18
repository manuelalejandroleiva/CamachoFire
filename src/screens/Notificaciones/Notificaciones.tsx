import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import { InfinityScroll } from '@/src/Components/InfinityScroll'
import { Avatar } from 'react-native-elements'
import Circles from '@/src/Components/Circles/Circles'
import FireExtinguisher from '@/src/Icons/FireExtinguisher'
import { colorpallet } from '@/src/Components/color/color'
import ArrowSign from '@/src/Icons/ArrowSign'
import { useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store/store'
import { useRoute } from '@react-navigation/native'
import { navigates } from '@/RootNavigation'
import useGoBack from '@/src/Hooks/GoBack'


interface Notificaciones {
    datetime: string,

    description: string,
    type: string

}

const Notificaciones = () => {
    const { handlegoBack } = useGoBack()

    const [dataNotificaciones, setDataNotificaciones] = useState<Notificaciones[]>([
        {
            datetime: '02/01/2023 8:05',
            description: 'Ruta RUT22-0002 asignada.',
            type: 'Route'
        },
        {
            datetime: '02/01/2023 8:05',
            description: 'Almacén te asignó extintores de préstamo.',
            type: 'Extintor'
        },


    ])

    const getNotificaciones = ({ item }: { item: Notificaciones }) => {
        return (
            <TouchableOpacity style={tw`flex w-full my-2`}>
                <View style={tw`flex w-[350px] h-[100px] flex-row bg-white rounded-lg items-center justify-between border-black shadow-lg `}>

                    <View style={tw`flex px-4 w-[50px]`}>
                        <Circles width={80} height={80} >
                            {item.type === 'Extintor' && <FireExtinguisher color={'#D9D9D9'} color1='#1A5E9C' />}
                            {item.type === 'Route' && <ArrowSign color={'#1A5E9C'} />}

                        </Circles>

                    </View>
                    <View style={tw`flex w-[250px]  items-start justify-between px-4   `}>
                        <Text style={tw`text-black font-bold`}>{item.datetime}</Text>
                        <Text style={tw`text-black `}>{item.description}</Text>
                    </View>
                </View>
            </TouchableOpacity>



        )
    }


    return (
        <LayoutHeader text='Notificaciones' leftIcon={
            <TouchableOpacity style={tw`flex pt-2`} onPress={handlegoBack} >
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>
        }>


            <View style={tw`flex w-full items-center justify-between`}>
                <InfinityScroll
                    data={dataNotificaciones}
                    Component={getNotificaciones}
                    style={tw`mb-[60px]`}
                />

            </View>


        </LayoutHeader>
    )
}

export default Notificaciones

const styles = StyleSheet.create({})
