import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import ArrowBack from '@/src/Icons/ArrowBack'
import TextInput from '@/src/Components/TextInput/TextInput'
import SearchIcon from '@/src/Icons/Search'
import { tw } from '@/lib'
import { colorpallet } from '@/src/Components/color/color'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import Plus from '@/src/Icons/Plus'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store/store'
import { navigates } from '@/RootNavigation'
import { setClienteExtintor } from '@/src/Store/ClienteExtintor.store'
import { useFieldControl } from '@/lib/Forms'
import { CLienteSucursal, setCliente } from '@/src/Store/Cliente.store'
import { useSQLiteContext } from 'expo-sqlite'
import * as Animatable from 'react-native-animatable';
import { drizzle } from 'drizzle-orm/expo-sqlite'
import *  as schema from '@/db/schema'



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
  const dispatch = useAppDispatch()

  const db = useSQLiteContext()

  const dri = drizzle(db, { schema })
  const search = {
    search: useFieldControl<string>("", [])
  }

  const { comercialName,
    companyName,
    contactName,
    id,
    sucursales, sucursales_copy } = useAppSelector((state: RootState) => state.ClienteStore);



  const filterall = async () => {
    console.log(sucursales)
    const exi = await dri.query.Sucursales.findMany({
      //@ts-ignore
      where: { sucursales_clientes: id },
    });



  }



  useEffect(() => {
    filterall();

  }, [filterall]);





  const searchHandle = (s: string) => {

    dispatch(setCliente({ sucursales: s ? sucursales?.filter(x => x.companyName.toLowerCase().includes(s.toLowerCase())) : sucursales_copy }))
  };



  return (
    <><LayoutHeader
      text='Sucursales'
      leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
        <ArrowBack color='white' />
      </TouchableOpacity>}
      rightIcon={
        <TouchableOpacity onPress={() => { 
          navigates('NewExtinguisherSucursal')
        }}>
          <Plus />
        </TouchableOpacity>
      }
    >
      <TextInput
        type='user'
        leftIcon={<SearchIcon />}
        style={[tw`rounded rounded-lg border-2 w-[350px]`, { borderBottomWidth: 1, borderBottomColor: colorpallet.primary }]}
        placeholder="Buscar"
        placeholderTextColor={colorpallet.primary}
        value={search.search.value}
        onChangeText={(s) => searchHandle(s)} />
    </LayoutHeader><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>
        <Animatable.View animation="bounceIn" duration={600}>
          <View style={tw`flex-1 flex-row w-[350px]  bg-white rounded-lg items-center justify-start my-2  `}>

            <View style={tw`flex  items-start justify-between px-2 gap-2`}>
              <View style={tw`flex w-[340px] items-center border-b border-gray-300 justify-between`}>
                <Text style={tw`flex text-center text-lg text-[${colorpallet.blue}]`}>
                  Detalles del Cliente
                </Text>
              </View>
              <Text >
                Razon Social: <Text style={tw` text-md font-bold`}>{companyName}</Text>
              </Text>
              <Text >
                Nombre comercial: <Text style={tw`text-md font-bold`}>{comercialName}</Text>
              </Text>
              <Text >
                Ejecutivo de cuenta: <Text style={tw` text-md font-bold`}>{contactName}</Text>
              </Text>
              <Text >
                Sucursales: <Text style={tw` text-md font-bold`}>{sucursales?.length}</Text>
              </Text>
            </View>
          </View>

          <View style={tw`flex w-[300px] items-center border-b border-gray-300 justify-between`}></View>


          {sucursales?.map((s: any, index: number) => {



            return (
              <TouchableOpacity key={`${s.id ?? 'key'}_${index}`} style={tw`flex-1  w-[350px]  bg-white rounded-lg items-start justify-start mt-2 px-4 p-2  `}
                onPress={() => {
                  dispatch(setClienteExtintor({ officeId: s.id }))
                  navigates('ExtintoresSucursal')
                }}>
                <Text style={tw` font-bold  text-md `}>
                  {s.companyName}
                </Text>
                {Platform.OS === 'ios' ? (
                  <Text style={tw`text-base`}>
                    Matriz : <Text style={tw`font-bold text-md`}>{!s?.matriz ? 'No' : 'Sí'}</Text>
                  </Text>
                ) : (
                  <Text style={tw`text-base`}>
                    Matriz : <Text style={tw`font-bold text-md`}>{s?.matriz === 'No' ? 'No' : 'Sí'}</Text>
                  </Text>
                )}

                <Text style={tw`   `}>
                  Extintores en sucursal: <Text style={tw`font-bold text-md  `}>{s.extintores}</Text>
                </Text>
              </TouchableOpacity>
            );
          })}


        </Animatable.View>


      </ScrollView>
    </>
  )
}

export default SucursalesClientes

const styles = StyleSheet.create({})