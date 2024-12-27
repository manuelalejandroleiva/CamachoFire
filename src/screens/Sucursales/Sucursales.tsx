import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import Camera from '@/src/Icons/Camera'
import { useRoute } from '@react-navigation/native'
import { colorpallet } from '@/src/Components/color/color'
import { navigates } from '@/RootNavigation'

const Sucursales = () => {
    const { handlegoBack } = useGoBack()
    const route = useRoute()
    //@ts-ignore
    const { id_sucursal } = route.params

    return (
        <>
            <LayoutHeader
                text='Sucursal'
                leftIcon={
                    <TouchableOpacity style={tw`flex pt-2`} onPress={handlegoBack}>
                        <ArrowBack color='#D9D9D9' />
                    </TouchableOpacity>
                }
                rightIcon={
                    <TouchableOpacity style={tw`pt-4`}>
                        <Camera color="#D9D9D9" />
                    </TouchableOpacity>
                }
            />
            <View style={[tw`flex-1 w-full items-center justify-between  `, { zIndex: 0 }]}>
                <Image source={require('@/assets/img/image_example.png')} style={tw`w-full`} />

                {/* Aquí centramos el TouchableOpacity */}
                <TouchableOpacity
                    style={[
                        tw`flex-grow-1 bg-white rounded-lg w-[350px]  items-end justify-around mt-50`, // Ajusta el tamaño y centramiento
                        { position: 'absolute' }, // Esto lo mantiene encima de la imagen
                    ]}
                >
                    {/* Puedes añadir contenido dentro del TouchableOpacity si lo deseas */}
                    <View style={tw`flex flex-row w-full items-start justify-start pt-2 border border-gray-300`}>
                        <View style={tw`flex w-[300px]   px-4 `}>
                            <Text style={tw`font-bold text-[${colorpallet.primary}] text-lg uppercase`}>Grupo Camacho</Text>
                            <Text style={tw` text-[${colorpallet.primary}] text-lg uppercase`}>Chihuahua</Text>

                        </View>
                        <TouchableOpacity style={tw`flex  items-end justify-end `} onPress={() => { 
                            navigates('GeoLocation')
                        }}>
                            <Image source={require('@/assets/img/Details.png')} />
                        </TouchableOpacity>


                    </View>
                    <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300    `}>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Dirección: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Calle 31 802 </Text>

                        </View>

                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Colonia: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Obrera</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Codigo postal: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> 31350</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Ciudad: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Chihuahua,Chihuhaua,Mexico</Text>


                        </View>
                    </View>

                    <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300`}>

                        <View style={tw`flex w-full items-center justify-center   px-4  border-gray-300 `}>
                            <Text style={tw`font-bold text-[${colorpallet.primary}] text-lg `}>Contacto en Sucursal</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Contacto: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Nombre Apellido</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Tipo de contacto: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Mostrador</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Telefono: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg underline `}> 6141234567</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Ext: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> 01</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Celular: </Text>
                            <Text style={tw`text-gray-600 font-semibold text-lg underline `}> 6141234567</Text>


                        </View>
                    </View>

                    <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300`}>
                        <View style={tw`flex w-full items-center justify-center    border-gray-300 `}>
                            <Text style={tw`font-bold text-[${colorpallet.primary}] text-lg `}>Datos de Pago</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Forma de Pago: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg  `}> 04-Tarjeta de crédito</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Metodo de Pago: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg  `}> PUE-Pago en una sola exhibicion</Text>


                        </View>
                       
                    </View>









                </TouchableOpacity>
            </View>
        </>
    )
}

export default Sucursales

const styles = StyleSheet.create({})
