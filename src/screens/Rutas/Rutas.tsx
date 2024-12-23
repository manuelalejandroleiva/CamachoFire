import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import { navigates } from '@/RootNavigation'
import Bell from '@/src/Icons/Bell'
import Tabs from '@/src/Components/Tabs/tabs'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import { CustomButton as Button } from '@/src/Components/Button/Button'


interface Data {
    id: number,
    title?: string,
    type?: boolean
    client?: string,
    motive?: string,
    extintores?: number,
    prestamo?: boolean,
    timesuggested?: string,
    starttime?: string
    deadtime?: string
}
const Rutas = () => {
    const { toggleDrawers } = useGoBack()

    const [data, setData] = useState<Data[]>([
        {
            id: 1,
            title: 'RE22-0001',
            client: 'Grupo Camacho - Chihuahua',
            motive: 'Inspección',
            extintores: 5,
            type: true,
            prestamo: true,
            starttime: "8:10 a.m",
            deadtime: '8:30 a.m.',
            timesuggested: "9:00 am"
        },
        {
            id: 2,
            title: 'RE22-0002',
            client: 'eMobile - Oficinas',
            motive: 'Inventario',
            type: false,
            extintores: 2,
            prestamo: true,
            starttime: "8:10 a.m",
            deadtime: '8:30 a.m.',
            timesuggested: "12:00 p.m."
        },
        {
            id: 3,
            title: 'OS22-0001',
            client: 'Grupo Camacho - Chihuahua',
            motive: 'Inspección',
            type: true,
            extintores: 5,
            prestamo: true,
            timesuggested: "9:00 am",
            starttime: "8:10 a.m",
            deadtime: '8:30 a.m.'
        },
        {
            id: 4,
            title: 'RE22-0003',
            client: 'Oxxo - Independencia',
            motive: 'Inspección',
            type: true,
            extintores: 5,
            prestamo: true,
            starttime: "8:10 a.m",
            deadtime: '8:30 a.m.'

        }


    ])

    const handleNavigate = (id: number) => {
        navigates('Sucursales', {
            id_sucursal: id
        })
    }


    const handleMenuAccion=(id:number)=>{
        navigates('MenuAccion')
    }



    const visited = () => (
        <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex w-full h-full items-center bg-[${colorpallet.secondary}]  justify-between`}>
            <View style={tw`flex w-full min-h-[85px] items-center justify-around pt-2 border-b border-gray-300`} >

                <Text style={tw`text-black text-lg font-bold `}>
                    RUT22-0001 / 01 de enero de 2023
                </Text>
                <View style={tw`flex flex-row w-full items-center justify-around`}>

                    <View style={tw`flex flex-row w-full w-1/2 items-center justify-center `}>
                        <Text style={tw`text-gray-500 font-semibold`}>Taller:</Text>
                        <Text style={tw`text-black font-semibold`}>Local</Text>

                    </View>

                    <View style={tw`flex flex-row w-full w-1/2 items-center justify-center `}>
                        <Text style={tw`text-gray-500 font-semibold`}>Ruta Foranea:</Text>
                        <Text style={tw`text-black font-semibold`}>Si</Text>

                    </View>
                </View>

            </View>
            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex w-full  items-center justify-start`}>
                {data.filter(x => x.type).map(s => {
                    return (
                        <TouchableOpacity key={s.id} style={tw`flex-1 w-[350px]  bg-white rounded-lg items-center justify-start my-4  `} onPress={()=>handleMenuAccion(s.id)} >
                            <View style={tw`flex flex-row w-full items-start justify-start pt-2`}>
                                <View style={tw`flex w-[300px]   px-4 `}>
                                    <Text style={tw`font-bold text-gray-600 text-lg uppercase`}>{s.title}</Text>

                                </View>
                                <TouchableOpacity style={tw`flex  items-end justify-end `} onPress={() => handleNavigate(s.id)}>

                                    <Image source={require('@/assets/img/Details.png')} />
                                </TouchableOpacity>


                            </View>

                            <View style={tw`flex w-full items-start justify-start px-4 flex-wrap`}>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Cliente: {s.client}</Text>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Motivo: {s.motive}</Text>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Extintores: {s.extintores}</Text>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Préstamo: {s.prestamo ? `Si` : `No`}</Text>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Hora de inicio: {s.starttime}</Text>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Hora de término: {s.deadtime}</Text>

                            </View>






                        </TouchableOpacity>

                    )
                })}

            </ScrollView>


            <Button
                color={colorpallet.red}
                type='square'
                text='Terminar ruta'
                icon
                style={[tw`w-full   rounded-none`]}
                onPress={() => {
                    // Keyboard.dismiss();
                    // handleLogin()
                }}
            />




        </ScrollView>
    );

    const nonevisited = () => (
        <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex w-full h-full items-center bg-[${colorpallet.secondary}]  justify-between`}>
            <View style={tw`flex w-full min-h-[85px] items-center justify-around pt-2 border-b border-gray-300`} >

                <Text style={tw`text-black text-lg font-bold `}>
                    RUT22-0001 / 01 de enero de 2023
                </Text>
                <View style={tw`flex flex-row w-full items-center justify-around`}>

                    <View style={tw`flex flex-row w-full w-1/2 items-center justify-center `}>
                        <Text style={tw`text-gray-500 font-semibold`}>Taller:</Text>
                        <Text style={tw`text-black font-semibold`}>Local</Text>

                    </View>

                    <View style={tw`flex flex-row w-full w-1/2 items-center justify-center `}>
                        <Text style={tw`text-gray-500 font-semibold`}>Ruta Foranea:</Text>
                        <Text style={tw`text-black font-semibold`}>Si</Text>

                    </View>
                </View>

            </View>
            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex w-full  items-center justify-start`}>
                {data.filter(x => !x.type).map(s => {
                    return (
                        <TouchableOpacity key={s.id} style={tw`flex-1 w-[350px]  bg-white rounded-lg items-center justify-start my-4  `} onPress={()=>handleMenuAccion(s.id)} >
                            <View style={tw`flex flex-row w-full items-start justify-start pt-2`}>
                                <View style={tw`flex w-[300px]   px-4 `}>
                                    <Text style={tw`font-bold text-gray-600 text-lg uppercase`}>{s.title}</Text>

                                </View>
                                <TouchableOpacity style={tw`flex  items-end justify-end `} onPress={() => handleNavigate(s.id)}>

                                    <Image source={require('@/assets/img/Details.png')} />
                                </TouchableOpacity>


                            </View>

                            <View style={tw`flex w-full items-start justify-start px-4 flex-wrap`}>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Cliente: {s.client}</Text>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Motivo: {s.motive}</Text>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Extintores: {s.extintores}</Text>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Préstamo: {s.prestamo ? `Si` : `No`}</Text>
                                <Text style={tw`text-gray-600 font-semibold text-lg `}> Hora sugerida: {s.timesuggested}</Text>


                            </View>






                        </TouchableOpacity>

                    )
                })}

            </ScrollView>


            <Button
                color={colorpallet.green}
                type='square'
                text='Iniciar Ruta'
                icon
                style={[tw`w-full   rounded-none`]}
                onPress={() => {
                    // Keyboard.dismiss();
                    // handleLogin()
                }}
            />




        </ScrollView>

    );

    return (
        <><LayoutHeader
            text='Ruta'
            leftIcon={<TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                <HamburguerMenu color='white' />
            </TouchableOpacity>}

            rightIcon={<TouchableOpacity style={tw`flex items-end justify-end pt-4`} onPress={() => { }}>
                <Image source={require('@/assets/img/help.png')} style={tw`w-[24px] h-[24px]`} />
            </TouchableOpacity>} />
            <Tabs routes={[
                { key: 'first', title: 'SIN VISITAR' },
                { key: 'second', title: 'VISITADAS' },
            ]} firstRoute={nonevisited} secondRoute={visited} />


        </>
    )
}

export default Rutas

const styles = StyleSheet.create({})