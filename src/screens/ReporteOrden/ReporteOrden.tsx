import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import ArrowBack from '@/src/Icons/ArrowBack'
import { Image } from 'react-native'
import useGoBack from '@/src/Hooks/GoBack'
import { tw } from '@/lib'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { useRoute } from '@react-navigation/native'
import { navigates } from '@/RootNavigation'

interface Items {
    name: string[]
}

interface Data {
    index: number,
    extinguisher_tag: string,
    total: number,
    name: string,
    items: Items
}

const ReporteOrden = () => {
    const { handlegoBack } = useGoBack()
    const router=useRoute()
    //@ts-ignore
    const {start}=router.params
    const [data, setData] = useState<Data[]>([
        {
            index: 1,
            extinguisher_tag: 'EXT23-000059',
            total: 236.51,
            name: 'EXTINTOR PQS ABC CAP 4.5 KG',
            items: {
                name: ['Mantenimiento', 'Juego de empagues Extintor PQS PC']
            }
        },
        {
            index: 2,
            extinguisher_tag: 'EXT23-000060',
            total: 616.01,
            name: 'EXTINTOR PQS ABC CAP 4.5 KG',
            items: {
                name: ['Mantenimiento', 'Juego de empagues Extintor PQS PC', 'Anilla Estándar Extintor']
            }
        }
    ])
    return (
        <><></><LayoutHeader
            text={`Reporte de la orden`}
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>}

            rightIcon={<TouchableOpacity style={tw`pt-5`}>
                <Image source={require('@/assets/img/picture_as_pdfs.png')} />
            </TouchableOpacity>} /><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2`}>

                    <View style={tw`flex w-[340px] items-center border-b border-gray-300 justify-between`}>
                        <Text style={tw`flex text-center text-lg text-gray-400`}>
                            Detalles de la Orden

                        </Text>


                    </View>
                    <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300    `}>


                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Folio: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> OS23-1060 </Text>

                        </View>

                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Cliente: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Oxxo </Text>

                        </View>

                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Sucursal: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Mirador</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Direccion: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Mirador, 1234, Mirador, 31205</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Ciudad: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Chihuahua, Chihuahua</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Fecha de recolección: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> 29/12/2023</Text>


                        </View>

                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Folio de cotizacion: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}>COT235687</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Folio de contrato: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}>CT2300001</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Extintores para servicios: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}>2</Text>


                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Fecha de entrega: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}>02/01/2024</Text>


                        </View>
                    </View>




                </View>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 `}>
                    <View style={tw`flex w-[320px] items-center justify-center border-b-1 border-b-gray-500`}>

                        <Text style={tw`text-lg font-semibold text-[${colorpallet.blue}]`}>Extintores - Lote 1</Text>

                    </View>

                    <View style={tw`flex w-full flex-row items-start justify-start`}>
                        <Text style={tw`text-[${colorpallet.gray}] text-lg`}>#Extintor</Text>
                        <View style={tw`flex w-[220px] items-end justify-end`}>
                            <Text style={tw`text-[${colorpallet.gray}] text-lg`}>Total</Text>
                        </View>
                    </View>


                    <View style={tw`flex w-full items-start justify-start`}>
                        {data.map(s => (
                            <View key={s.index} style={tw`flex w-full items-start justify-start`}>
                                <View style={tw`flex w-full flex-row`}>
                                    <Text style={tw`font-semibold text-black text-lg`}>{s.index}</Text>
                                    <Text style={tw`font-semibold text-black text-lg px-4`}>{s.extinguisher_tag}</Text>
                                    <View style={tw`flex w-[150px] items-end justify-end`}>
                                        <Text style={tw`text-[${colorpallet.gray}] text-lg`}>$ {s.total}</Text>
                                    </View>
                                </View>
                                <View style={tw`flex w-full items-start justify-start flex-wrap`}>
                                    <Text style={tw`text-black text-lg uppercase ${Platform.OS === 'android' ? `px-6` : ``}`}>{s.name}</Text>
                                </View>
                                {s.items.name.map(l => {
                                    return (
                                        <View key={l + 's'} style={tw`flex w-full flex-row items-start justify-start flex-wrap my-2 ${Platform.OS === 'android' ? `px-7` : ``}`}>

                                            <Text style={tw`text-black text-lg uppercase `}>{l}</Text>
                                        </View>
                                    )
                                })}
                            </View>
                        ))}
                    </View>

                </View>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 `}>
                    <View style={tw`flex w-[320px] items-center justify-center border-b-1 border-b-gray-500`}>

                        <Text style={tw`text-lg font-semibold text-[${colorpallet.blue}]`}>Total</Text>

                    </View>

                    <View style={tw`flex w-full flex-row items-start justify-start`}>
                        <Text style={tw`text-black text-lg px-4`}>Subtotal sin IVA</Text>
                        <View style={tw`flex w-[150px] items-end justify-end`}>
                            <Text style={tw` text-lg`}>$0.00</Text>
                        </View>
                    </View>
                    <View style={tw`flex w-full flex-row items-start justify-start`}>
                        <Text style={tw`text-black text-lg px-4`}>IVA</Text>
                        <View style={tw`flex w-[250px] items-end justify-end`}>
                            <Text style={tw` text-lg`}>$0.00</Text>
                        </View>
                    </View>
                    <View style={tw`flex w-full flex-row items-start justify-start my-2`}>
                        <Text style={tw`text-black text-lg px-4`}>Total a pagar</Text>
                        <View style={tw`flex w-[170px] items-end justify-end`}>
                            <Text style={tw` text-lg`}>$0.00</Text>
                        </View>
                    </View>


                </View>

                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 `}>
                    <View style={tw`flex w-[320px] items-center justify-center border-b-1 border-b-gray-500`}>
                        <Text style={tw`text-lg font-semibold text-[${colorpallet.blue}]`}>Registro del pago </Text>
                    </View>
                    <View style={tw`flex  w-full items-start justify-start flex-wrap`}>
                        <View style={tw`flex flex-row`}>
                            <Text style={tw`text-[${colorpallet.gray}] text-lg`}>Fecha y hora del pago:</Text>
                            <Text style={tw` text-lg px-2`}>02/01/2023 12:56</Text>
                        </View>
                        <View style={tw`flex flex-row`}>
                            <Text style={tw`text-[${colorpallet.gray}] text-lg`}>Folio de referencia:</Text>
                            <Text style={tw` text-lg px-2`}>1234567890</Text>
                        </View>
                        <View style={tw`flex flex-row flex-wrap`}>
                            <Text style={tw`text-[${colorpallet.gray}] text-lg`}>Comentarios:</Text>
                            <Text style={tw` text-lg px-2`}>Pago realizado a traves de una tarjeta de credito</Text>
                        </View>


                    </View>

                </View>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 `}>
                    <View style={tw`flex w-[320px] items-center justify-center border-b-1 border-b-gray-500`}>
                        <Text style={tw`text-lg font-semibold text-[${colorpallet.blue}]`}>Información de Pago</Text>
                    </View>
                    <View style={tw`flex  w-full items-start justify-start flex-wrap`}>
                        <View style={tw`flex flex-row`}>
                            <Text style={tw`text-[${colorpallet.gray}] text-lg`}>Forma de pago:</Text>
                            <Text style={tw` text-lg px-2`}>04-Tarjeta de crédito</Text>
                        </View>
                        <View style={tw`flex flex-row`}>
                            <Text style={tw`text-[${colorpallet.gray}] text-lg`}>Método de pago:</Text>
                            <Text style={tw` text-lg px-2`}>PUE-Pago en una {'\n'}sola exhibición</Text>
                        </View>


                    </View>

                </View>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 `}>
                    <View style={tw`flex w-[320px] items-center justify-center border-b-1 border-b-gray-500`}>
                        <Text style={tw`text-lg font-semibold text-[${colorpallet.blue}]`}>Prestamos</Text>
                    </View>
                    <View style={tw`flex  w-full items-start justify-start flex-wrap`}>
                        <View style={tw`flex flex-row`}>
                            <Text style={tw`text-[${colorpallet.gray}] text-lg`}>#Extintor recolectado:</Text>
                            <Text style={tw` text-[${colorpallet.gray}] text-lg px-2`}>Prestado</Text>
                        </View>
                        <View style={tw`flex w-full flex-wrap`}>
                            <Text style={tw` text-lg`}>1. PIE23200064 / EXT23-000103</Text>
                            <Text style={tw` text-lg`}>2. PIE23200065 / EXT23-000104</Text>

                        </View>


                    </View>

                </View>

                {start ?<View style={tw`flex w-[350px] items-center justify-center my-2`}>
                    <Button
                        text='Evidencias en la recolección'
                        style={tw`w-[350px] pt-8`}
                        onPress={() => navigates('Evidence')} />
                    <Button
                        text='Evidencias en la salida de taller'
                        style={tw`w-[350px] pt-2`}
                        onPress={() => { }} />
                    <Button
                        text='Evidencias en la entrega'
                        style={tw`w-[350px] pt-2`}
                        onPress={() => { }} />

                    <Button
                        text='Firmas en la recolección'
                        style={tw`w-[350px] pt-2`}
                        onPress={() => { }} />


                    <Button
                        text='Firmas en la entrega'
                        style={tw`w-[350px] pt-2`}
                        onPress={() => { }} />

                </View>:<View style={tw`flex w-[350px] flex-row items-center justify-center my-2`}>
                    <Button
                        text='Evidencias'
                        style={tw`w-[200px] `}
                        onPress={() => navigates('Evidence')} />
                    <Button
                        text='Firmas'
                        style={tw`w-[180px] `}
                        onPress={() => { }} />
                    

                </View> } 
            </ScrollView></>

    )
}

export default ReporteOrden

const styles = StyleSheet.create({})