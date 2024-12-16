import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { tw } from '@/lib'
import { colorpallet } from '@/src/Components/color/color'

const Subheader = () => {
    const date = new Date()
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    //@ts-ignore
    const formatteddate = date.toLocaleDateString('es-ES', opciones)
    return (
        <View style={[tw`flex w-full min-h-[150px] bg-[${colorpallet.primary}] items-start justify-center border-b border-white rounded-b-xl`,{zIndex:0}]}>
            <Text style={tw`text-white font-bold text-2xl px-6`}>Hola Manuel</Text>
            <Text style={tw`text-white font-semibold text-lg px-6`}>{formatteddate}</Text>
        </View>

    )
}

export default Subheader

const styles = StyleSheet.create({})