import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import { CustomButton as Button } from '@/src/Components/Button/Button'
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

const ResumenOrden = () => {
    const { handlegoBack } = useGoBack()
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
        <><LayoutHeader
            text='Resumen de la orden'
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='white' />
            </TouchableOpacity>} />
            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 mt-2`}>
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
                                        <View style={tw`flex w-full flex-row items-start justify-start flex-wrap my-2 ${Platform.OS === 'android' ? `px-7` : ``}`}>

                                            <Text style={tw`text-black text-lg uppercase `}>{l}</Text>
                                        </View>
                                    )
                                })}
                            </View>
                        ))}
                    </View>

                </View>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 mt-2`}>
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
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 mt-2`}>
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


                <View key={Math.random().toString()} style={tw`flex w-full items-center justify-around`}>

                    <View style={tw`flex w-full items-center justify-around`}>
                        <Button
                            text='Ver Evidencias'
                            style={tw`w-[350px] pt-8 uppercase  `}
                            onPress={() => navigates('Evidence')}
                        />
                    </View>

                    <Button
                        color={colorpallet.blue}
                        text='Continuar'
                        style={tw`w-[350px] pt-4 uppercase `} onPress={() => {
                            navigates('FirmaRecoleccion')
                        }} />

                </View>


            </ScrollView></>
    )
}

export default ResumenOrden

const styles = StyleSheet.create({})