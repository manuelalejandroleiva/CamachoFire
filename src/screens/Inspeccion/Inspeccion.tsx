import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import useGoBack from '@/src/Hooks/GoBack'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import Tabs from '@/src/Components/Tabs/tabs'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import Tick from '@/src/Icons/Tick'
import { useAppDispatch } from '@/src/Store/hooks'
import { setInspeccion } from '@/src/Store/Inspeccion.store'
import { navigates } from '@/RootNavigation'
import { CustomButton as Button } from '@/src/Components/Button/Button'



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

const Inspeccion = () => {
    const { handlegoBack } = useGoBack()
    const dispatch=useAppDispatch()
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

    const handleNewExtinguisher=(s:Data)=>{
        dispatch(setInspeccion({extintor:s.extintor,name:s.name}))
        navigates('NewExtinguisherInspeccion')
    }


    const showInspeccionados = () => (
        <View style={tw`flex-grow-1 w-full items-center`}>
            <View style={tw`flex w-full items-center justify-start`}>
                <TouchableOpacity style={tw`w-[320px] flex-row h-[36px] bg-white rounded items-center justify-center my-2`}>
                    <Image source={require('@/assets/img/qr_code_scanner.png')} />
                    <Text style={tw`text-[${colorpallet.primary}] font-bold`}>INSPECCIONAR EXTINTOR</Text>
                </TouchableOpacity>
                {/* Asegúrate de que este texto esté en el mismo contenedor */}
                <View style={tw`flex w-[320px] items-start justify-start  `}>
                    <Text style={tw`text-gray-600 mt-2 `}>
                        Extintores  inspeccionados: {data.filter(x => x.type == 'I').length} de {data.length}
                    </Text>
                </View>
                <ScrollView contentContainerStyle={tw`flex w-full  items-center justify-start`}>


                    {data.filter(x => x.type == "I").map(s => {

                        const coloracceso = s.access?.acceso === "true" ? `#2DD36F` : `transparent`
                        const coloraltura = s.access?.altura === 'medium' ? `#F59E0B` : coloracceso
                        const colorsennal=s.access?.sennal ==="false"?`#EF4444`:coloracceso
                        return (
                            <TouchableOpacity key={s.id} style={tw`flex-grow-1 flex-row w-[350px]  bg-white rounded-lg items-center justify-start my-2  `} onPress={()=>handleNewExtinguisher(s)} >

                                <View style={tw`flex  items-start justify-between px-2 gap-2 my-4`}>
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

                </ScrollView>
            </View>
            <View style={tw`flex w-[350px]`}>
                    <Button
                        color={colorpallet.blue}
                        onPress={()=>navigates('ResumenInspeccion')}

                        text='FINALIZAR INSPECCION'
                        style={tw`w-[350px] uppercase pt-4 `}

                    />

                </View>
        </View>

    )

    const showNoInspeccionados = () => (
        <View style={tw`flex-grow-1 w-full items-center`}>
            <View style={tw`flex w-full items-center justify-start`}>
                <TouchableOpacity style={tw`w-[320px] flex-row h-[36px] bg-white rounded items-center justify-center my-4`}>
                    <Image source={require('@/assets/img/qr_code_scanner.png')} />
                    <Text style={tw`text-[${colorpallet.primary}] font-bold`}>INSPECCIONAR EXTINTOR</Text>
                </TouchableOpacity>
                {/* Asegúrate de que este texto esté en el mismo contenedor */}
                <View style={tw`flex w-[320px] items-start justify-start  `}>
                    <Text style={tw`text-gray-600 mt-2 `}>
                        Extintores no inspeccionados: {data.filter(x => x.type == 'NI').length} de {data.length}
                    </Text>
                </View>
                <ScrollView contentContainerStyle={tw`flex w-full  items-center justify-start`}>


                    {data.filter(x => x.type == "NI").map(s => {
                        return (
                            <TouchableOpacity key={s.id} style={tw`flex-1 flex-row w-[350px]  bg-white rounded-lg items-center justify-start my-1  `} onPress={()=>handleNewExtinguisher(s)}  >

                                <View style={tw`flex  items-start justify-between px-2 gap-2`}>
                                    <Text style={tw`text-gray-700 font-bold text-xl`}>{s.name}</Text>
                                    <Text style={tw`text-gray-600 `}>Extintor:{s.extintor}</Text>
                                    <Text style={tw`text-gray-600 `}>Ubicación:{s.location}</Text>
                                    <Text style={tw`text-gray-600 `}>Motivo por el cual no se inspecciono:{s.motivo}</Text>



                                </View>
                            </TouchableOpacity>

                        )
                    })}

                </ScrollView>
            </View>
        </View>
    )
    return (
        <><LayoutHeader
            text='Inspeccion'
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>}

            rightIcon={
                <TouchableOpacity onPress={() => { }}  >
                    <Text style={tw`text-white pt-4`}>FALTANTES</Text>
                </TouchableOpacity>
            }
        />
            <Tabs
                routes={[
                    { key: 'first', title: 'INSPECCIONADOS' },
                    { key: 'second', title: 'NO INSPECCIONADOS' },
                ]}
                firstRoute={showInspeccionados}
                secondRoute={showNoInspeccionados} />
                
               
                
                </>

                
    )
}

export default Inspeccion

const styles = StyleSheet.create({})