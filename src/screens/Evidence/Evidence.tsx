import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { tw } from '@/lib'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { colorpallet } from '@/src/Components/color/color'
import { navigates } from '@/RootNavigation'

const Evidence = () => {
    return (

        <><LayoutHeader
            text='Evidencias en recolección'
            change
            rightIcon={
                <TouchableOpacity onPress={() => navigates('ReporteOrden',{
                    start:false
                })} style={tw`flex items-center justify-around pt-3 `}   >
                    <Text style={tw`uppercase text-[${colorpallet.blue}]  `}> Cerrar</Text>
                </TouchableOpacity>
            } />



            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>

                <View style={tw`flex w-full items-center justify-around pt-4`}>
                    <Image source={require('@/assets/img/extinguisher_example.png')} />

                    <Text style={tw`font-bold text-lg`}>EXT23-000059</Text>

                </View>
            </ScrollView></>
    )
}

export default Evidence

const styles = StyleSheet.create({})