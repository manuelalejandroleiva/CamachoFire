import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store/store'
import { colorpallet } from '@/src/Components/color/color'
import { ScrollView } from 'react-native-gesture-handler'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { navigates } from '@/RootNavigation'
import { setInspeccion } from '@/src/Store/Inspeccion.store'


interface DataName {
    id: number,
    name: string
    extintor: string,
    servicios: string,
    refacciones: string,
    precio_total: string
}

const OrdenesServiciosLotesList = () => {
    const { handlegoBack } = useGoBack()
    const { name } = useAppSelector((state: RootState) => state.InspeccionSlice);
    const dispatch=useAppDispatch()

    const [data, setData] = useState<DataName[]>([
        {
            id: 1,
            name: 'EXT23-000059',
            extintor: 'EXTINTOR PQS ABC CAP 4.5 KG',
            servicios: 'Mantenimiento',
            refacciones: 'Juego empaques Extintor PQS PC',
            precio_total: '$236.51'

        }
    ])
    return (
        <><LayoutHeader
            text={`Orden de servicio - ${name}`}
            leftIcon={<TouchableOpacity style={tw`flex pt-2`} onPress={handlegoBack}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} /><ScrollView contentContainerStyle={tw`flex w-full  items-center justify-start`}>
                <TouchableOpacity style={tw`w-[320px] flex-row h-[36px] bg-white rounded items-center justify-center my-4`}>
                    <Image source={require('@/assets/img/qr_code_scanner.png')} />
                    <Text style={tw`text-[${colorpallet.primary}] font-bold uppercase`}>escanear extintor</Text>
                </TouchableOpacity>


                {data.map((s) => {
                    return (
                        <><TouchableOpacity key={s.id} style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2`} 
                        onPress={()=>{
                                dispatch(setInspeccion({name:s.name,extintor:s.extintor}))
                                navigates('OrdenServicioProperties')
                        }}
                        >
                            <View style={tw`flex  w-full items-start justify-start pt-2     `}>
                                <View style={tw`flex w-full flex-row items-start gap-4 justify-start`}>
                                    <Text style={tw`text-lg text-[#707070] font-bold px-2`}>{s.name}</Text>

                                </View>
                                <View style={tw`flex w-full flex-row items-start  justify-start`}>
                                    <Text style={tw`text-lg text-[#707070]  `}>Extintor</Text>
                                    <Text style={tw`text-lg text-[#707070] font-bold px-2`}>{s.extintor}</Text>

                                </View>

                                <View style={tw`flex w-full flex-row items-start  justify-start`}>
                                    <Text style={tw`text-lg text-[#707070]  `}>Servicios</Text>
                                    <Text style={tw`text-lg text-[#707070] font-bold px-2`}>{s.servicios}</Text>

                                </View>
                                <View style={tw`flex w-full flex-row items-start  justify-start flex-wrap`}>
                                    <Text style={tw`text-lg text-[#707070]  `}>Refacciones</Text>
                                    <Text style={tw`text-lg text-[#707070] font-bold px-2`}>{s.refacciones}</Text>

                                </View>
                                <View style={tw`flex w-full flex-row items-start gap-4 justify-start`}>
                                    <Text style={tw`text-lg text-[#707070]  `}>Precio Total</Text>
                                    <Text style={tw`text-lg text-[#707070] font-bold px-2`}>{s.precio_total}</Text>

                                </View>


                            </View>

                        </TouchableOpacity>

                        </>

                    )
                })}


                <Button
                    color={colorpallet.blue}
                    onPress={()=>navigates('OrdenServicioLotes')}

                    text='CERRAR LOTE'
                    style={tw`w-[350px] pt-8 uppercase `} />




            </ScrollView></>



    )
}

export default OrdenesServiciosLotesList

const styles = StyleSheet.create({})