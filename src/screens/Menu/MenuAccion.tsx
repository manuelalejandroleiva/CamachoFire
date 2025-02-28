import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import ArrowBack from '@/src/Icons/ArrowBack'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import Subheader from '@/src/Layouts/LoginLayout/LayoutHeader/Subheader'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import FireExtinguisher from '@/src/Icons/FireExtinguisher'
import { navigates } from '@/RootNavigation'

const MenuAccion = () => {
    const { handlegoBack } = useGoBack()
    return (
        <><LayoutHeader

            leftIcon={<TouchableOpacity style={tw`flex pt-2`} onPress={handlegoBack}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>}
            rightIcon={<TouchableOpacity style={tw`pt-4`}>
                <Image source={require('@/assets/img/cloud.png')} />
            </TouchableOpacity>} />

            <Subheader
                title='RE22-0001'
                motivo='Recolección'
                group='Grupo Camacho - Chihuahua'
                total={5}

            />

            <ScrollView contentContainerStyle={tw`flex-grow w-full bg-[${colorpallet.secondary}] items-center justify-between`}>


                <View style={tw`flex w-full items-center justify-around pt-4`}>
                    <TouchableOpacity style={tw`flex flex-row w-[320px] h-[65px] bg-white rounded-lg items-center justify-evenly `} onPress={() =>
                        navigates('ExtintoresCliente')}>
                        <FireExtinguisher color1={colorpallet.primary} color={colorpallet.secondary} />
                        <Text style={tw` font-bold text-lg text-[${colorpallet.primary}] `}>Extintores del cliente</Text>

                    </TouchableOpacity>

                    <TouchableOpacity style={tw`flex flex-row w-[320px] h-[65px] bg-white rounded-lg items-center justify-evenly my-3 `}
                        onPress={() => navigates('NewExtinguisher')}>
                        <Image source={require('@/assets/img/add_circle.png')} />
                        <Text style={tw` font-bold text-lg text-[${colorpallet.primary}] `}>Nuevo extintor</Text>

                    </TouchableOpacity>



                    <TouchableOpacity style={tw`flex flex-row w-[320px] h-[65px] bg-white rounded-lg items-center justify-evenly my-2 `}
                        onPress={() => navigates('InspeccionCliente')}>
                        <Image source={require('@/assets/img/frame_inspect.png')} />
                        <Text style={tw` font-bold text-lg text-[${colorpallet.primary}] `}>Inspeccion</Text>

                    </TouchableOpacity>

                    <TouchableOpacity style={tw`flex flex-row w-[320px] h-[65px] bg-white rounded-lg items-center justify-evenly my-2 `}
                    onPress={()=>navigates('ReporteInspeccion')}>
                        <Image source={require('@/assets/img/picture_as_pdf.png')} />
                        <Text style={tw` font-bold text-lg text-[${colorpallet.primary}] `}>Reporte de Inspección</Text>

                    </TouchableOpacity>
                    <TouchableOpacity style={tw`flex flex-row w-[320px] h-[65px] bg-white rounded-lg items-center justify-evenly my-2 `} onPress={()=>
                        navigates('OrdenesServicios')
                    }>
                        <Image source={require('@/assets/img/construction.png')} />
                        <Text style={tw` font-bold text-lg text-[${colorpallet.primary}] `}>Orden de servicio</Text>

                    </TouchableOpacity>
                    <TouchableOpacity style={tw`flex flex-row w-[320px] h-[65px] bg-white rounded-lg items-center justify-evenly my-2 `} onPress={()=>navigates('ReporteOrden',{
                        start:false
                    })}>
                        <Image source={require('@/assets/img/picture_as_pdf.png')} />
                        <Text style={tw` font-bold text-lg text-[${colorpallet.primary}] `}>Reporte de la orden </Text>

                    </TouchableOpacity>



                </View>

            </ScrollView>



            <View style={tw`flex w-full items-center justify-center `}>
                <Text style={tw`text-gray-600 `}>Visita iniciada el 02/01/2024 a las 9:00</Text>

            </View>

            <TouchableOpacity style={tw`flex flex-row w-full h-[50px] bg-[${colorpallet.green}] items-center justify-between`}>
                <Image source={require('@/assets/img/double_arrow.png')} />
                <View style={tw`flex w-full items-center justify-center pr-8`}>
                    <Text style={tw`text-white font-bold uppercase`}>Iniciar VISITA</Text>
                </View>


            </TouchableOpacity>


        </>
    )
}

export default MenuAccion

const styles = StyleSheet.create({})