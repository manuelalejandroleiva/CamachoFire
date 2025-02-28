import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import Plus from '@/src/Icons/Plus'
import useGoBack from '@/src/Hooks/GoBack'
import ArrowBack from '@/src/Icons/ArrowBack'
import { tw } from '@/lib'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import { Modals } from '@/src/Components/Modal'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { useAppDispatch } from '@/src/Store/hooks'
import { setInspeccion } from '@/src/Store/Inspeccion.store'
import { navigates } from '@/RootNavigation'


interface DataProps {
    id: number,
    name: string,
    amount: number,
    state: boolean
}

const OrdenServicioLotes = () => {

    const { handlegoBack } = useGoBack()
    const dispatch = useAppDispatch()
    const [visible, setVisible] = useState<boolean>(false)
    const [data, setData] = useState<DataProps[]>(
        [
            {
                id: 1,
                name: "Lote 1",
                amount: 2,
                state: true

            }
        ]
    )

    const handleOrderName = (s: DataProps) => {
        dispatch(setInspeccion({ name: s.name }))
        navigates('OrdenesServiciosLotesList')
    }
    return (
        <><LayoutHeader
            text='Órdenes de servicio'
            leftIcon={<TouchableOpacity style={tw`flex pt-2`} onPress={handlegoBack}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>}
            rightIcon={<TouchableOpacity onPress={() => setVisible(!visible)} style={tw`flex flex-row items-center justify-between pt-4`}>
                <Plus />

            </TouchableOpacity>} /><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>


                {data.map(s => {
                    return (
                        <><TouchableOpacity key={s.id} style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2`}
                            onPress={() => handleOrderName(s)}>
                            <View style={tw`flex  w-full items-start justify-start pt-2     `}>
                                <View style={tw`flex w-full flex-row items-start gap-4 justify-start`}>
                                    <Text style={tw`text-lg text-[#707070] font-bold px-2`}>{s.name}</Text>
                                    <Text style={tw`text-green-600 bg-green-200  uppercase`}>{s.state ? `Abierto` : `Cerrado`}</Text>
                                </View>

                                <View style={tw`flex w-full items-end justify-end`}>
                                    <Image source={require('@/assets/img/arrow_forward_ios.png')} />

                                </View>
                                <View style={tw`flex w-full items-start justify-start bottom-2`}>
                                    <Text style={tw`text-lg text-[#707070] font-bold px-2`}>Cantidad de exteriorers : {s.amount}</Text>

                                </View>
                            </View>

                        </TouchableOpacity>


                        </>
                    )
                })}
                <View key={Math.random().toString()} style={tw`flex w-full items-center justify-around`}>
                    <Button
                        color={colorpallet.blue}
                        text='Continuar'
                        style={tw`w-[350px] pt-8 uppercase`}
                        onPress={() => navigates('Informationpago')}
                    />
                </View>





            </ScrollView>









            <Modals heigt='50' stateappear={visible} title='Esta a punto de abrir un nuevo lote'  >
                <View style={tw`flex-1 w-full h-[64px] items-center justify-between pt-6`} >
                    <Text style={tw`text-gray-600 text-lg `}>
                        Desea continuar?

                    </Text>


                </View>
                <View style={tw`flex flex-row w-full items-end justify-end`}>
                    <Button
                        color={colorpallet.blue}

                        text='Aceptar'
                        style={tw`w-[150px] pt-8 uppercase `} onPress={() => setVisible(!visible)} />


                    <Button


                        text='Cancelar'
                        style={tw`w-[150px] pt-8 uppercase  `} onPress={() => setVisible(!visible)} />

                </View>



            </Modals></>
    )
}

export default OrdenServicioLotes

const styles = StyleSheet.create({})