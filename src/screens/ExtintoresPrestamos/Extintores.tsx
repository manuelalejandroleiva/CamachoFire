import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'

interface Data {
    id: number,
    name: string,
    description: string
}

const Extintores = () => {
    const { toggleDrawers } = useGoBack()
    const [dataExtintores, setDataExtintores] = useState<Data[]>([
        {
            id: 1,
            name: "EXT23-000100",
            description: 'EXTINTOR PQS ABC CAP 4.5 KG'
        },
        {
            id: 2,
            name: "EXT23-000101",
            description: 'EXTINTOR PQS ABC CAP 4.5 KG'
        }
    ])
    return (
        <><LayoutHeader
            text='Extintores de préstamo'
            leftIcon={<TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                <HamburguerMenu color='white' />
            </TouchableOpacity>} /><ScrollView contentContainerStyle={tw`flex w-full  items-center justify-start`}>


                {dataExtintores.map(s => {
                    return (
                        <TouchableOpacity key={s.id} style={tw`flex-1 flex-row w-[350px]  bg-white rounded-lg items-center justify-start my-4  `}  >
                            <View style={tw`flex w-[50px] h-[83px] border border-gray-300 items-center justify-center rounded`}>
                                <Text>{s.id}</Text>

                            </View>
                            <View style={tw`flex  items-start justify-between px-2`}>
                                <Text style={tw`text-gray-700 font-bold text-xl`}>{s.name}</Text>
                                <Text style={tw`text-gray-600 `}>{s.description}</Text>


                            </View>
                        </TouchableOpacity>

                    )
                })}

            </ScrollView></>
    )
}

export default Extintores

const styles = StyleSheet.create({})