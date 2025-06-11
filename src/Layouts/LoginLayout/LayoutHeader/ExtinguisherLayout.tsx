import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { ReactNode } from 'react'
import { tw } from '@/lib'
import { ExtinguisherSucursalData } from '@/src/Interfaces/ExtinguisherInterface'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'


interface Props {
    children?: ReactNode,
    extinguishers?: ExtinguisherSucursalData[],
    onpress: () => void
}

const ExtinguisherLayout = ({ children, extinguishers, onpress }: Props) => {
    return (


        <View style={tw`flex-1 w-full`}>
            {/* Contenedor de encabezado */}
            <View style={tw`items-start justify-start px-6 mt-4`}>
                <Text style={tw`font-normal text-md`}>
                    Total de extintores: {extinguishers?.length}
                </Text>
            </View>

            {/* Scrollable content */}
            <ScrollView
                nestedScrollEnabled
                contentContainerStyle={tw`flex w-full items-center justify-between`} // espacio para que no quede tapado por el botón
            >
                {children}
            </ScrollView>

            {/* Botón fijo al fondo */}
           {extinguishers && extinguishers?.length>0 &&  <TouchableOpacity
                style={[
                    tw`relative bottom-1 left-4 w-[${Platform.OS==='ios'?`390px`:`350px`}] h-[50px] items-center justify-center rounded-xl`,
                    { backgroundColor: colorpallet.blue },
                ]}
                onPress={onpress}
            >
                <Text style={tw`text-white`}>Sincronizar</Text>
            </TouchableOpacity>} 
        </View>



    )
}

export default ExtinguisherLayout

const styles = StyleSheet.create({})