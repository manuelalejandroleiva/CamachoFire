import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import ArrowBack from '@/src/Icons/ArrowBack'
import TextInput from '@/src/Components/TextInput/TextInput'
import SearchIcon from '@/src/Icons/Search'
import { tw } from '@/lib'
import { colorpallet } from '@/src/Components/color/color'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import Plus from '@/src/Icons/Plus'


interface Items {
  id: number
  name: string,
  matriz: boolean,
  extintores_sucursal: number
}


interface Data {
  id: number,
  social_reazon: string,
  commertial_name: string,
  excecutive_account: string,
  sucursales: number,
  item: Items[]

}

const SucursalesClientes = () => {
  const { handlegoBack } = useGoBack()
  const [data, setData] = useState<Data>(
    {
      id: 1,
      social_reazon: 'Grupo Camacho y sucesores S de RL de CV',
      commertial_name: 'Camacho Fire',
      excecutive_account: 'Nombre y apellidp',
      sucursales: 2,
      item: [
        {
          id: 1,
          name: 'Proteccion Industrial',
          extintores_sucursal: 5,
          matriz: true
        }
      ]
    }
  )
  return (
    <><LayoutHeader
      text='Sucursales'
      leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
        <ArrowBack color='white' />
      </TouchableOpacity>}
      rightIcon={
        <TouchableOpacity>
          <Plus />
        </TouchableOpacity>
      }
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



        <View style={tw`flex-1 flex-row w-[350px]  bg-white rounded-lg items-center justify-start my-4  `}   >

          <View style={tw`flex  items-start justify-between px-2 gap-2`}>
            <View style={tw`flex w-[340px] items-center border-b border-gray-300 justify-between`}>
              <Text style={tw`flex text-center text-lg text-[${colorpallet.blue}]`}>
                Detalles del Cliente

              </Text>


            </View>
            <Text style={tw`text-gray-500 font-bold text-lg `}>Razon Social: {data.social_reazon}</Text>
            <Text style={tw`text-gray-500 font-bold text-lg `}>Nombre comercial: {data.commertial_name}</Text>
            <Text style={tw`text-gray-500 font-bold text-lg `}>Ejecutivo de cuenta: {data.excecutive_account}</Text>
            <Text style={tw`text-gray-500 font-bold text-lg `}>Sucursales: {data.sucursales}</Text>




          </View>
        </View>

        <View style={tw`flex w-[300px] items-center border-b border-gray-300 justify-between`}>
        </View>


        {data.item.map(s => {
          return (
            <View key={s.id} style={tw`flex-1  w-[350px]  bg-white rounded-lg items-start justify-start my-4 px-4  `}   >

              <Text style={tw`text-gray-500 font-bold text-lg `}> {s.name}</Text>
              <Text style={tw`text-gray-500 font-bold text-lg `}> Matriz: {s.matriz ? `Si` : 'No'}</Text>
              <Text style={tw`text-gray-500 font-bold text-lg `}> Extension en sucursal: {s.extintores_sucursal}</Text>
            </View>

          )

        })}



      </ScrollView></>
  )
}

export default SucursalesClientes

const styles = StyleSheet.create({})