import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import useGoBack from '@/src/Hooks/GoBack'
import ArrowBack from '@/src/Icons/ArrowBack'
import { tw } from '@/lib'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store/store'
import { colorpallet } from '@/src/Components/color/color'
import { navigates } from '@/RootNavigation'
import { Modals } from '@/src/Components/Modal'
import { convertToISO, convertToSpanishDate, formatDate } from '@/lib/Outputs'




interface Access {
    acceso: string,
    altura: string,
    sennal: string
}
interface Data {
    id: number,
    name: string,
    extintor: string,
    location: string,
    estado?: string,
    type: 'I' | 'NI'
    motivo?: string
    requireph?: boolean,
    lastrecharge?: Date,
    lastmaintenance?: Date,
    access?: Access
}

const Extintor = () => {
    const { handlegoBack } = useGoBack()
    const { route, instance } = useAppSelector((state: RootState) => state.RouteGeneral);
    const [visible, setVisible] = useState<boolean>(false)
    const [data, setData] = useState<string[]>([]);


    useEffect(() => {
        const phDatesArray = Array.isArray(instance?.phDates)
            ? instance.phDates
            : JSON.parse(instance?.phDates as string);
        const formatDat = formatDate(phDatesArray);
        setData([formatDat])
    }, [instance?.phDates]);






    return (
        <><LayoutHeader
            text={`Extintor: ` + (route ?? instance?.tag)}
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} />
            <TouchableOpacity
                style={[
                    tw`flex  rounded-lg w-[350px]  items-center mx-auto pt-8  justify-start `, { zIndex: 1 }// Esto lo mantiene encima de la imagen
                ]}
            >
                {/* Puedes añadir contenido dentro del TouchableOpacity si lo deseas */}
                <View style={tw`flex flex-row w-full items-start justify-start pt-2 border-gray-300`}>
                    <View style={tw`flex w-full items-center justify-center   px-4 `}>
                        <Text style={tw`font-bold text-[${colorpallet.primary}] text-lg uppercase`}>extintor</Text>
                    </View>



                </View>
                <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300    `}>
                    <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                        <Text style={tw`text-gray-600 font-semibold text-md `}> Extintor: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-md `}> {instance?.extinguisherLabel?.code || instance?.tag} </Text>

                    </View>

                    <View style={tw`flex w-full flex-row items-center justify-start`}>
                        <Text style={tw`text-gray-600 font-semibold text-md `}> Fecha de registro: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-md `}> {formatDate(instance?.createdAt.toString() as string)}</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start`}>
                        <Text style={tw`text-gray-600 font-semibold text-md `}> Fecha de fabricación: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-md `}>
                            {convertToISO(new Date().toDateString())}</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start`}>
                        <Text style={tw`text-gray-600 font-semibold text-md `}> Folio del Cliente: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-md `}> {instance?.clientFolio}</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                        <Text style={tw`text-gray-600 font-semibold text-md `}> Ubicación: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-md `}> {instance?.clientLocation}</Text>


                    </View>

                    <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                        <Text style={tw`text-gray-600 font-semibold text-md `}> Comentarios: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-md `}>{instance?.aditionalComment}</Text>


                    </View>
                </View>







                <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300`}>
                    <View style={tw`flex w-full items-center justify-center    border-gray-300 `}>
                        <Text style={tw`font-bold text-[${colorpallet.primary}] text-lg `}>Servicios</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start`}>
                        <Text style={tw`text-gray-600 font-semibold text-md`}> Última Recarga: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-md `}> {convertToISO(instance?.lastRecharge.toString() as string)}</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start flex-wrap pt-2`}>
                        <Text style={tw`text-gray-600 font-semibold text-md `}> Último Servicio</Text>

                        <Text style={tw`text-gray-600 font-semibold text-md  `}> {convertToISO(instance?.lastMaintenance.toString() as string)}</Text>


                    </View>

                </View>


                <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300`}>
                    <View style={tw`flex w-full items-center justify-center    border-gray-300 `}>
                        <Text style={tw`font-bold text-[${colorpallet.primary}] text-lg `}>Pruebas Hidrostáticas</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                        {data.map((s: any, t: number) => {


                            return (
                                <View key={t} style={tw`flex w-[250px] flex-row items-center justify-start my-1`}>
                                    <Text style={tw`text-gray-600 font-semibold text-md`}>Prueba hidrostática {t + 1}: </Text>
                                    <Text style={tw`text-gray-600 font-semibold text-md`}>{s.includes('NaN') ? `Ninguna` : s}</Text>
                                </View>
                            )
                        })}



                    </View>


                </View>









            </TouchableOpacity>


            <TouchableOpacity style={tw`w-full flex-row h-[50px] bg-white rounded items-center justify-center my-4`} onPress={() => {
                setVisible(!visible)
            }} >
                <Image source={require('@/assets/img/qr_code_scanner.png')} />
                <Text style={tw`text-[${colorpallet.primary}] font-bold uppercase`}>reemplazar etiqueta</Text>
            </TouchableOpacity>
            <Modals heigt='64' stateappear={visible} title='Reemplazar etiqueta'  >
                <View style={tw`flex-1 w-full h-[64px] items-center justify-between pt-6`} >
                    <Text style={tw`text-gray-600 text-lg `}>
                        Antes de continuar, favor de pegar en el extintor la nueva etiqueta QR.

                    </Text>


                </View>

                <TouchableOpacity style={tw`flex-grow-1 w-full items-end justify-end px-4 pb-4`} onPress={() => {

                    setVisible(!visible)
                    navigates('ReplaceTag')
                }

                }>
                    <Text style={tw`font-bold text-lg text-[${colorpallet.primary}]`}>Continuar</Text>
                </TouchableOpacity>

            </Modals>




        </>




    )
}

export default Extintor

const styles = StyleSheet.create({})