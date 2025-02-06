import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import Bell from '@/src/Icons/Bell'
import { navigates } from '@/RootNavigation'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import TextInput from '@/src/Components/TextInput/TextInput'
import AccountCircle from '@/src/Icons/AccountCircle'
import { colorpallet } from '@/src/Components/color/color'
import SearchIcon from '@/src/Icons/Search'
import { ScrollView } from 'react-native-gesture-handler'


interface Data {
    id: number,
    name: string,
    fullName: string,
    account_excecutive: string,
    sucursales: number
}

const CatalogoClientes = () => {
    const { toggleDrawers } = useGoBack()
    const [data, setData] = useState<Data[]>(
        [
            {
                id: 1,
                name: 'Camacho Fire',
                fullName: 'Grupo Camacho y sucesores S de RL de CV',
                account_excecutive: 'Nombre y apellido',
                sucursales: 2
            },
            {
                id: 2,
                name: 'Público en general',
                fullName: 'Público en general',
                account_excecutive: 'Nombre y apellido',
                sucursales: 23

            }
        ]
    )
    return (
        <><LayoutHeader
            text='Catálogo de clientes'
            leftIcon={<TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                <HamburguerMenu color='white' />
            </TouchableOpacity>}
        >
            <TextInput
                type='user'
                leftIcon={<SearchIcon />}
                style={[tw`rounded rounded-lg border-2 w-[350px]`, { borderBottomWidth: 1, borderBottomColor: colorpallet.primary }]}
                placeholder="Search"
                placeholderTextColor={colorpallet.primary}
                value={""}
                onChangeText={(s) => { }} />
        </LayoutHeader><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>
                {data.map(s => {
                    return (
                        <TouchableOpacity key={s.id} style={tw`flex-1 flex-row w-[350px]  bg-white rounded-lg items-center justify-start my-4  `} onPress={()=>navigates('SucursalesCliente')}  >

                            <View style={tw`flex  items-start justify-between px-2 gap-2`}>
                                <Text style={tw`text-gray-700 font-bold text-xl`}>{s.name}</Text>
                                <Text style={tw`text-gray-600 font-bold `}>{s.fullName}</Text>
                                <Text style={tw`text-gray-600  font-semibold`}>Ejecutivo de cuenta:  {s.account_excecutive}</Text>
                                <Text style={tw`text-gray-600 font-bold `}>Sucursales:{s.sucursales}</Text>



                            </View>
                        </TouchableOpacity>

                    )
                })}

            </ScrollView></>
    )
}

export default CatalogoClientes

const styles = StyleSheet.create({})