import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import useGoBack from '@/src/Hooks/GoBack'
import ArrowBack from '@/src/Icons/ArrowBack'
import { tw } from '@/lib'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store/store'
import { colorpallet } from '@/src/Components/color/color'
import { navigates } from '@/RootNavigation'
import { Modals } from '@/src/Components/Modal'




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
    const { route } = useAppSelector((state: RootState) => state.RouteGeneral);
    const [visible, setVisible] = useState<boolean>(false)
    const [data, setData] = useState<Data[]>([
        {
            id: 1,
            name: "EXT23-000001",
            extintor: 'EXTINTOR PQS ABC CAP 4.5 KG',
            location: 'Oficina del departamento de ventas',
            estado: 'Buen estado',
            type: "I",
            requireph: true,
            lastrecharge: new Date(25, 5, 2022),
            lastmaintenance: new Date(25, 5, 2023),
            access: {
                acceso: "true",
                altura: "medium",
                sennal: "false"
            }

        },
        {
            id: 2,
            name: "EXT23-000002",
            extintor: 'EXTINTOR PQS ABC CAP 9.0 KG',
            location: 'Oficina del departamento de compras',
            estado: 'Mantenimiento Preventivo',
            type: "I",
            requireph: true,
            lastrecharge: new Date(25, 5, 2022),
            lastmaintenance: new Date(25, 5, 2023),
            access: {
                acceso: "true",
                altura: "true",
                sennal: "true"
            }

        },
        {
            id: 3,
            name: "EXT23-000004",
            extintor: 'EXTINTOR PQS ABC CAP 9.0 KG',
            location: 'Rampa',

            type: "NI",
            motivo: 'No se brindo acceso a la rampa'
        }
    ])


    return (
        <><LayoutHeader
            text={`Extintor:` + route}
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
                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Extintor: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-lg `}> EXTINTOR PQS ABC CAP 4.5kg </Text>

                    </View>

                    <View style={tw`flex w-full flex-row items-center justify-start`}>
                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Fecha de registro: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-lg `}> 01/02/2018</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start`}>
                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Fecha de fabricacion: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-lg `}> 01/02/2018</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start`}>
                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Folio del Cliente: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-lg `}> PI01</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Ubicacion: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Oficina del departamento de ventas</Text>


                    </View>

                    <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Comentarios: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-lg `}>Se encuentra al lado del departamento de ventas</Text>


                    </View>
                </View>







                <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300`}>
                    <View style={tw`flex w-full items-center justify-center    border-gray-300 `}>
                        <Text style={tw`font-bold text-[${colorpallet.primary}] text-lg `}>Servicios</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start`}>
                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Ultima Recarga: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-lg  `}> 25/05/2022</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Ultimo Mantenimiento </Text>

                        <Text style={tw`text-gray-600 font-semibold text-lg  `}> 25/05/2023</Text>


                    </View>

                </View>


                <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300`}>
                    <View style={tw`flex w-full items-center justify-center    border-gray-300 `}>
                        <Text style={tw`font-bold text-[${colorpallet.primary}] text-lg `}>Pruebas Hidrostáticas</Text>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-start`}>
                        <Text style={tw`text-gray-600 font-semibold text-lg `}> Prueba hidrostática 1: </Text>

                        <Text style={tw`text-gray-600 font-semibold text-lg  `}> 01/05/2019</Text>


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