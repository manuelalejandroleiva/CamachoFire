import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import ArrowBack from '@/src/Icons/ArrowBack'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { colorpallet } from '@/src/Components/color/color'
import { ScrollView } from 'react-native-gesture-handler'
import Tick from '@/src/Icons/Tick'
import TextInput from '@/src/Components/TextInput/TextInput'
import { navigates } from '@/RootNavigation'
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


const ResumenInspeccion = () => {
    const { handlegoBack } = useGoBack()
    const [inspeccionados, setInspeccionados] = useState<boolean>(false)
    const [noinspeccionados, setNoInspeccionados] = useState<boolean>(false)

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
            text={`Inspección`}
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} /><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-8 gap-4 px-2`}>

                    <View style={tw`flex w-[340px] items-center border-b border-gray-300 justify-between`}>
                        <Text style={tw`flex text-center text-lg text-gray-400`}>
                            Detalles de la inspeccion

                        </Text>


                    </View>
                    <View style={tw`flex  w-full items-start justify-start pt-2 border border-gray-300    `}>


                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Cliente: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Grupo Camacho </Text>

                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Sucursal: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Proteccion Industrial </Text>

                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Fecha de inspección: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> 02/01/2024</Text>

                        </View>

                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Extintores inspeccionados: </Text>

                            <Text style={tw`text-gray-600 font-semibold text-lg `}> 3 de 4</Text>

                        </View>
                        <View style={tw`flex w-full flex-row items-center justify-start flex-wrap`}>
                            <Text style={tw`text-gray-600 font-semibold text-lg `}> Observaciones Generales: </Text>

                            <TextInput style={tw` w-[290px] h-[100px] mx-2 `} multiline numberOfLines={8} placeholder='Observaciones Generales' scrollEnabled />

                        </View>

                    </View>




                </View>


                <TouchableOpacity style={tw`flex w-full items-center jusitify-center`} onPress={() => setInspeccionados(!inspeccionados)}>
                    <Text style={tw`text-blue-600 text-lg`}> Extintores inspeccionados</Text>

                </TouchableOpacity>

                {inspeccionados && data.filter(x => x.type == "I").map(s => {

                    const coloracceso = s.access?.acceso === "true" ? `#2DD36F` : `transparent`
                    const coloraltura = s.access?.altura === 'medium' ? `#F59E0B` : coloracceso
                    const colorsennal = s.access?.sennal === "false" ? `#EF4444` : coloracceso
                    return (
                        <TouchableOpacity key={s.id} style={tw`flex-grow-1 flex-row w-[350px]  bg-white rounded-lg items-center justify-start my-4  `}>

                            <View style={tw`flex  items-start justify-between px-2 gap-2`}>
                                <Text style={tw`text-gray-700 font-bold text-xl`}>{s.name}</Text>
                                <Text style={tw`text-gray-600 `}>Extintor:{s.extintor}</Text>
                                <Text style={tw`text-gray-600 `}>Ubicación:{s.location}</Text>
                                <Text style={tw`text-gray-600 `}>Estado:{s.estado}</Text>
                                <Text style={tw`text-gray-600 `}>¿Requiere PH?: {s.requireph ? `Si` : `No`}</Text>
                                <Text style={tw`text-gray-600 `}>Última recarga:{s.lastrecharge?.toDateString()}</Text>
                                <Text style={tw`text-gray-600 `}>Último mantenimiento:{s.lastmaintenance?.toDateString()}</Text>
                                <View style={tw`flex w-full flex-row items-center justify-around gap-2`}>
                                    <View
                                        style={[
                                            tw`flex flex-row items-center justify-center rounded-full w-[106.6px] h-[25px] bg-white border`, // Mantiene el fondo blanco y aplica bordes
                                            { borderColor: coloracceso, borderWidth: 2 }, // Estilo dinámico para el color del borde
                                        ]}
                                    >
                                        <Text style={tw`text-[${coloracceso}] font-bold`}>Acceso</Text>
                                        <Tick color='#D9D9D9' colorsecundary='#2DD36F' />
                                    </View>



                                    <View
                                        style={[
                                            tw`flex flex-row items-center justify-center rounded-full w-[106.6px] h-[25px] bg-white border`, // Mantiene el fondo blanco y aplica bordes
                                            { borderColor: coloraltura, borderWidth: 2 }, // Estilo dinámico para el color del borde
                                        ]}
                                    >
                                        <Text style={tw`text-[${coloraltura}] font-bold`}>Altura</Text>
                                        <Tick color='#D9D9D9' colorsecundary={coloraltura} />
                                    </View>



                                    <View
                                        style={[
                                            tw`flex flex-row items-center justify-center rounded-full w-[106.6px] h-[25px] bg-white border`, // Mantiene el fondo blanco y aplica bordes
                                            { borderColor: colorsennal, borderWidth: 2 }, // Estilo dinámico para el color del borde
                                        ]}
                                    >
                                        <Text style={tw`text-[${colorsennal}] font-bold`}>Altura</Text>
                                        <Tick color='#D9D9D9' colorsecundary={colorsennal} />
                                    </View>
                                </View>




                            </View>

                        </TouchableOpacity>

                    )
                })}



                <TouchableOpacity style={tw`flex w-full items-center jusitify-center`} onPress={() => setNoInspeccionados(!noinspeccionados)}>
                    <Text style={tw`text-blue-600 text-lg`}> Extintores no inspeccionados</Text>

                </TouchableOpacity>


                {noinspeccionados && data.filter(x => x.type == "NI").map(s => {



                    return (
                        <TouchableOpacity key={s.id} style={tw`flex-grow-1 flex-row w-[350px]  bg-white rounded-lg items-center justify-start my-4  `}>

                            <View style={tw`flex  items-start justify-between px-2 gap-2`}>
                                <Text style={tw`text-gray-700 font-bold text-xl`}>{s.name}</Text>
                                <Text style={tw`text-gray-600 `}>Extintor:{s.extintor}</Text>
                                <Text style={tw`text-gray-600 `}>Ubicación:{s.location}</Text>
                                <Text style={tw`text-gray-600 `}>Estado:{s.estado}</Text>
                                <Text style={tw`text-gray-600 `}>¿Requiere PH?: {s.requireph ? `Si` : `No`}</Text>
                                <Text style={tw`text-gray-600 `}>Última recarga:{s.lastrecharge?.toDateString()}</Text>
                                <Text style={tw`text-gray-600 `}>Último mantenimiento:{s.lastmaintenance?.toDateString()}</Text>




                            </View>

                        </TouchableOpacity>

                    )
                })}


                <View style={tw`flex-1 w-[350px]`}>
                    <Button
                        color={`${colorpallet.blue}`}

                        text='Continuar'
                        style={tw`w-[350px] pt-8 `} onPress={() => navigates('Signatures')} />

                </View>



            </ScrollView></>
    )
}

export default ResumenInspeccion

const styles = StyleSheet.create({})