import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import { colorpallet } from '@/src/Components/color/color'
import { ScrollView } from 'react-native-gesture-handler'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { navigates } from '@/RootNavigation'

const EvidenciaRecoleccion = () => {
    const { handlegoBack } = useGoBack()
    return (
        <><LayoutHeader
            text='Evidencia de recolección'
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='white' />
            </TouchableOpacity>} />

            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 mt-4`}>
                    <View style={tw`flex w-full items-center justify-between `}>

                        <Text style={tw`text-lg font-bold text-[${colorpallet.gray}]`}>Recuerda ponerle la protección a </Text>

                        <Text style={tw`text-lg font-bold text-[${colorpallet.gray}]`}>cada uno de los extintores</Text>
                        <Text style={tw`text-lg font-bold text-[${colorpallet.gray}]`}>recolectados</Text>


                    </View>

                    <View style={tw`flex w-full items-center justify-around `}>
                        {["Recolección"].map((item, index) => (
                            <View key={index} style={tw`flex flex-row w-full items-center justify-around my-2`}>
                                <TouchableOpacity style={tw`flex items-start justify-start px-2`}>
                                    <Image source={require('@/assets/img/imagen.png')} />
                                </TouchableOpacity>
                                <View style={tw`flex w-[150px] items-start justify-start`}>
                                    <Text>{item}</Text>
                                </View>
                                <TouchableOpacity >
                                    <Image source={require('@/assets/img/Vector.png')} />
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>



                </View>
                <Button
                    color={colorpallet.blue}
                    text='Continuar'
                    style={tw`w-[350px] pt-8 uppercase `}
                    onPress={() => navigates('EvidenciaRecoleccion')} />



            </ScrollView>

        </>

    )
}

export default EvidenciaRecoleccion

const styles = StyleSheet.create({})