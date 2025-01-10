import { Image, Keyboard, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import TextInput from '@/src/Components/TextInput/TextInput'
import { CustomButton as Button } from '@/src/Components/Button/Button'


const ReplaceTag = () => {

    const { handlegoBack } = useGoBack()
    return (
        <><LayoutHeader
            text={`Reemplazar etiqueta`}
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} />


            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex-grow-1 w-full items-center justify-start`}>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-8 gap-4 `}>

                    <View style={tw`flex w-[340px] items-center border-b border-gray-300 justify-between`} >
                        <Text style={tw`flex text-center text-lg text-gray-400`}>
                            Antes realizar el escaneo, es necesario remover la etiqueta a reemplazar (si es que la tiene) y pegar la nueva etiqueta en el cuerpo del extintor.

                        </Text>


                    </View>
                    <View style={tw`flex w-full items-center justify-around my-4`}>
                        <Text style={tw`flex text-center font-bold text-lg pt-4 text-[${colorpallet.primary}]`}>
                            Etiqueta anterior

                        </Text>
                        <Text style={tw`flex text-center font-bold text-lg pt-2 text-black`}>
                            EXT23-000001

                        </Text>


                    </View>




                </View>


                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg  `}>
                    <View style={tw`flex flex-row  w-[240px] items-center justify-evenly  border-b-1`}>
                        <TextInput style={tw`bg-${colorpallet.secondary} w-[235px] px-4 mx-4 `} placeholder='Nueva etiqueta' />
                        <TouchableOpacity style={tw`flex w-[45px] h-[45px] bg-white rounded-lg border items-center justify-center mt-3 mx-2 `}>
                            <Image source={require('@/assets/img/qr_code_scanner.png')} />

                        </TouchableOpacity>
                    </View>


                    <View style={tw`flex w-[340px] items-center border-gray-300 justify-between border-b-1`} >
                        <Text style={tw`flex text-center text-lg text-gray-400 w-[290px]`}>
                            Al guardar, el extintor se identificará con la nueva etiqueta mientras que la etiqueta anterior pasará al estado BAJA y no podrá utilizarse de nuevo.

                        </Text>


                    </View>





                </View>
                <View style={tw`flex w-[350px]`}>
                    <Button
                        color={colorpallet.primary}

                        text='Guardar'
                        style={tw`w-[350px] pt-8`}

                    />

                </View>






            </ScrollView></>
    )
}

export default ReplaceTag

const styles = StyleSheet.create({})