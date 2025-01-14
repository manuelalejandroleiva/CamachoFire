import { StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native'
import React, { useRef, useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import Signature, { SignatureViewRef } from 'react-native-signature-canvas';
import ArrowBack from '@/src/Icons/ArrowBack'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import TextInput from '@/src/Components/TextInput/TextInput'
import { colorpallet } from '@/src/Components/color/color'
import { CustomButton as Button } from '@/src/Components/Button/Button';

const Signatures = () => {
    const { handlegoBack } = useGoBack()
    const firstsignaturered = useRef<SignatureViewRef>(null);
    const secondsignaturered = useRef<SignatureViewRef>(null);
    const { height } = useWindowDimensions();
    const [dynamicHeight, setDinamicHeight] = useState<number>(height * 0.3);
    return (
        <><LayoutHeader
            text={`Firmar reporte de inspección`}
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} /><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>
                <View style={tw`flex-1 w-[350px]  bg-white rounded-lg border-black shadow-lg my-8 gap-4 px-2`}>
                    <View style={tw`flex w-[340px] items-start border-b border-gray-300 justify-start`}>
                        <Text style={tw`flex text-center text-lg text-gray-400 `}>
                            Firma del cliente:

                        </Text>


                        <TextInput
                            type='email'
                            label="Nombre del cliente"

                            style={[tw`rounded border-2 w-[320px] px-4`, { borderBottomWidth: 1, borderBottomColor: colorpallet.primary }]}
                            placeholderTextColor={colorpallet.primary}


                        />
                    </View>
                    <View style={[tw`flex-grow h-[${Math.round(dynamicHeight)}px] max-h-[${Math.round(dynamicHeight)}px]
                         bg-white rounded-lg shadow-lg items-start justify-start mt-4 px-2`, { zIndex: 1 }]}>
                        
                        <Signature
                            ref={firstsignaturered}
                            onOK={(s) => { }}
                            onEmpty={() => {
                                alert('La firma es obligatoria por favor insertela')
                            }}
                            descriptionText="Firme dentro del cuadro"
                            webStyle={`.m-signature-pad--footer {display: none; }`}
                            imageType="image/png"
                            style={{ zIndex: 10 }}
                        />
                        <TouchableOpacity style={[tw`flex w-full items-end justify-end`, { zIndex: 18 }]} onPress={() => { }}>

                        </TouchableOpacity>

                       
                    </View>
                    <TouchableOpacity style={tw`flex w-full items-center justify-center  `} >
                        <Text style={tw`text-red-600 uppercase text-lg`}> Borrar </Text>
                    </TouchableOpacity>


                    <Text style={tw`  text-lg text-gray-400 px-4 `}>
                            Firma del auxiliar de servicio:

                        </Text>


                    
                        <View style={[tw`flex-grow h-[${Math.round(dynamicHeight)}px] max-h-[${Math.round(dynamicHeight)}px]
                         bg-white rounded-lg shadow-lg items-start justify-start mt-4 px-2`, { zIndex: 1 }]}>
                        
                        <Signature
                            ref={secondsignaturered}
                            onOK={(s) => { }}
                            onEmpty={() => {
                                alert('La firma es obligatoria por favor insertela')
                            }}
                            descriptionText="Firme dentro del cuadro"
                            webStyle={`.m-signature-pad--footer {display: none; }`}
                            imageType="image/png"
                            style={{ zIndex: 10 }}
                        />
                        <TouchableOpacity style={[tw`flex w-full items-end justify-end`, { zIndex: 18 }]} onPress={() => { }}>

                        </TouchableOpacity>
                       
                       
                    </View>
                    <TouchableOpacity style={tw`flex w-full items-center justify-center  `} >
                        <Text style={tw`text-red-600 uppercase text-lg`}> Borrar </Text>
                    </TouchableOpacity>


                    <Button
                        color={colorpallet.green}

                        text='Finalizar Inspeccion'
                        style={tw`w-[330px] pt-8 uppercase bottom-4 `} onPress={() => { }} />



                </View>
            </ScrollView></>
    )
}

export default Signatures

const styles = StyleSheet.create({})