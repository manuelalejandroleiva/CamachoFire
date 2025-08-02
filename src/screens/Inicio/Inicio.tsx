import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import { ScrollView } from 'react-native-gesture-handler'
import Subheader from '@/src/Layouts/LoginLayout/LayoutHeader/Subheader'
import ArrowSign from '@/src/Icons/ArrowSign'
import Cards from '@/src/Components/Cards/Cards'

import { colorpallet } from '@/src/Components/color/color'
import { navigates } from '@/RootNavigation'
import Bell from '@/src/Icons/Bell'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import useGoBack from '@/src/Hooks/GoBack'
import Person from '@/src/Icons/Person'
import { TokenData } from '@/src/Interfaces/AuthInterfaces'
import TokenService from '@/src/services/token.service'
import FloatingButton from '@/src/Floating/Floating'
import { Modals } from '@/src/Components/Modal'
import TextInput from '@/src/Components/TextInput/TextInput'
import SearchIcon from '@/src/Icons/Search'
import { useFieldControl } from '@/lib/Forms'
import { useClientes } from '@/src/Hooks/useClientes'
import { CompanyData } from '@/src/Interfaces/ClientInterface'
import CircleYellow from '@/src/Icons/CircleYellow'
import Circlegray from '@/src/Icons/CircleGray'

const Inicio = () => {

    const { toggleDrawers } = useGoBack()
    const [token, setToken] = useState<TokenData>()

    const [visible, setVisible] = useState<boolean>(false)
    const search = {
        search: useFieldControl<string>('')
    }
    const { clientes, searchClientesSU, loadMoreClientes, addClientesLocal, loading } = useClientes()
    const [selectedClientes, setSelectedClientes] = useState<CompanyData[]>([]);



    const [directAccess, setDirectAccess] = useState([
        {

            id: 0,
            name: `CATÁLOGO DE CLIENTES`,
            image: <Person />,
            route: `CatalogoClientes`

        },
        {

            id: 1,
            name: `Ruta`,
            image: <ArrowSign color={'#1A5E9C'} />,
            route: `Ruta`

        },
        {
            id: 2,
            name: `Ordenes de Servicio`,
            image: <Image source={require('@/assets/img/Sheet.png')} />,
            route: 'Ordenes de Servicio'

        },
        {
            id: 3,
            name: `Reporte de Inspeccion`,
            image: <Image source={require('@/assets/img/Sheet.png')} />,
            route: `Almacén`

        },
        {
            id: 4,
            name: `Extintores de Prestamo`,
            image: <Image source={require('@/assets/img/fire_extinguisher.png')} />,

            route: `ExtintoresPrestamos`

        }, {
            id: 5,
            name: `Reporteador`,
            image: <Image source={require('@/assets/img/stats-chart.png')} />,
            route: `Reporteador`


        }])



    const saveClientesDatabaseLocal = async () => {

        await addClientesLocal(selectedClientes)
        setVisible(!visible)

    }


    const getTOken = useCallback(async () => {
        const token = await TokenService.getFullToken()

        setToken(token as TokenData)
    }, [])

    useEffect(() => {
        getTOken()
    }, [getTOken])



    return (
        <><LayoutHeader

            text='Inicio'
            leftIcon={
                <TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                    <HamburguerMenu color='white' />
                </TouchableOpacity>
            }

            rightIcon={
                <TouchableOpacity style={tw`flex items-end justify-end`} onPress={() => navigates('Notificaciones')}>
                    <Bell color='white' />
                </TouchableOpacity>
            } />
            <Subheader msg={token?.msg} />
            {!loading ? <><ScrollView scrollToOverflowEnabled contentContainerStyle={[tw`flex-grow-1 w-full items-center justify-start`, { zIndex: 2 }]}>

                <View style={[tw`flex-grow-1  w-full items-center justify-start border-t rounded-t-2xl `]}>
                    <View style={tw`flex w-full items-center justify-start pt-4 `}>
                        <Text style={tw`text-black font-bold text-lg`}> Accesos Directos</Text>

                    </View>

                    <View style={tw`flex w-full flex-row items-start justify-evenly flex-wrap pt-4 shadow-lg`}>
                        {directAccess.map((s, t) => {
                            return (
                                <View key={s.id} style={tw`flex my-4`}>
                                    <Cards image={s.image} name={s.name.toUpperCase()} type='Image' route={s.route} />
                                </View>
                            )
                        })}

                    </View>


                    <TouchableOpacity style={tw`flex w-[350px] items-center justify-center bg-[${colorpallet.blue}] h-[50px] `} onPress={() => setVisible(!visible)}>
                        <Text style={tw`text-white`}> MODO SIN CONEXION</Text>
                    </TouchableOpacity>

                    <View style={tw`flex w-full items-center justify-between mt-2 `}>
                        <View style={tw`flex-grow-1 w-[350px] bg-white rounded-lg border-black shadow-lg gap-8`}>
                            <Text style={tw`text-black font-bold text-xl pt-2 px-2`}>Extintores Procesados</Text>

                            <View style={tw`flex flex-col w-full items-start justify-around pt-2 gap-4`}>
                                <View style={tw`flex flex-row w-full px-4`}>
                                    <View style={tw`flex w-1/2 items-start justify-center`}>
                                        <Text style={tw`font-bold text-lg`}>Inspecciones</Text>
                                    </View>

                                    <View style={tw`flex w-1/2 bg-[${colorpallet.orange}] items-center justify-center rounded-lg`}>
                                        <Text style={tw`text-white font-bold`}>10 extintores</Text>
                                    </View>
                                </View>
                                <View style={tw`flex flex-row w-full px-4`}>
                                    <View style={tw`flex w-1/2 items-start justify-center`}>
                                        <Text style={tw`font-bold text-lg`}>Instalaciones</Text>
                                    </View>

                                    <View style={tw`flex w-1/2 bg-[${colorpallet.orange}] items-center justify-center rounded-lg`}>
                                        <Text style={tw`text-white font-bold`}>0 extintores</Text>
                                    </View>
                                </View>
                                <View style={tw`flex flex-row w-full px-4`}>
                                    <View style={tw`flex w-1/2 items-start justify-center`}>
                                        <Text style={tw`font-bold text-lg`}>Recolecciones</Text>
                                    </View>

                                    <View style={tw`flex w-1/2 bg-[${colorpallet.orange}] items-center justify-center rounded-lg`}>
                                        <Text style={tw`text-white font-bold`}>15 extintores</Text>
                                    </View>
                                </View>
                                <View style={tw`flex flex-row w-full px-4`}>
                                    <View style={tw`flex w-1/2 items-start justify-center`}>
                                        <Text style={tw`font-bold text-lg`}>Entregas</Text>
                                    </View>

                                    <View style={tw`flex w-1/2 bg-[${colorpallet.orange}] items-center justify-center rounded-lg`}>
                                        <Text style={tw`text-white font-bold`}>8 extintores</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>



                </View>

            </ScrollView><Modals heigt='120' stateappear={visible}>
                    <View style={tw`flex w-full flex-row h-[40px] items-start justify-start  border-b border-b-[${colorpallet.blue}]`}>
                        <TouchableOpacity style={tw`w-[100px]`} onPress={() => setVisible(!visible)}>
                            <Text style={tw`text-gray-400 text-lg  `}>
                                Cancelar
                            </Text>

                        </TouchableOpacity>


                        <TouchableOpacity style={tw`flex w-[250px] items-end justify-end`} onPress={saveClientesDatabaseLocal}>
                            <Text style={tw`text-gray-400 text-lg font-bold  `}>
                                Guardar
                            </Text>

                        </TouchableOpacity>
                    </View>

                    <View style={tw`flex w-full items-center justify-around`}>
                        <TextInput
                            type='email'
                            leftIcon={<SearchIcon />}
                            style={[tw`rounded border-2 w-[350px]`, { borderBottomWidth: 1 }]}
                            placeholder="Search"
                            placeholderTextColor={colorpallet.primary}
                            value={search.search.value}
                            onChangeText={(s) => searchClientesSU(s)} />

                    </View>


                    <ScrollView
                        showsVerticalScrollIndicator
                        contentContainerStyle={tw`flex w-full flex-grow bg-white`}
                        onScrollEndDrag={loadMoreClientes}
                        onScrollToTop={loadMoreClientes}
                    >
                        {clientes.length > 0 ? clientes?.map((s, t) => {
                            const isSelected = selectedClientes.some(cliente => cliente.id === s.id) // Check if the item is selected

                            return (
                                <TouchableOpacity
                                    key={`${s.id ?? 'key'}_${t}`}
                                    style={tw`flex w-full flex-row py-2 px-4`}
                                    onPress={() => {
                                        if (isSelected) {
                                            // Remove item from selection
                                            setSelectedClientes(prev => prev.filter(cliente => cliente.id !== s.id))
                                        } else {
                                            // Add item to selection
                                            //@ts-ignore
                                            setSelectedClientes(prev => [...prev, s])
                                        }
                                    }}
                                >
                                    <View style={tw`flex-1 flex-row w-full items-center justify-between`}>
                                        <>
                                            <Text
                                                style={tw`text-black ${isSelected ? 'font-bold' : ''}`}
                                                numberOfLines={1}
                                                ellipsizeMode="middle"
                                            >
                                                {s.comercialName}
                                            </Text>
                                            <View style={tw`flex items-center justify-end`}>
                                                {isSelected ? <CircleYellow /> : <Circlegray />}
                                            </View>
                                        </>
                                    </View>
                                </TouchableOpacity>
                            )
                        }) : <View style={tw`flex-grow-1 w-full h-full items-center justify-center`}>
                            <ActivityIndicator size="large" color={colorpallet.blue_orange} />
                            <Text style={tw`font-bold text-lg mt-4`}>Cargando Clientes</Text>
                        </View>}
                    </ScrollView>





                </Modals></> : <View style={tw`flex-1 items-center justify-center`}>
                <ActivityIndicator size="large" color={colorpallet.blue_orange} />
                <Text style={tw`text-lg text-[${colorpallet.blue_orange}] font-semibold `}>Obteniendo datos</Text>
            </View>}




        </>



    )
}

export default Inicio

const styles = StyleSheet.create({})