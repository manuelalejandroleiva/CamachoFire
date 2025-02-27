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
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store/store'
import { navigates } from '@/RootNavigation'
import { setClienteExtintor } from '@/src/Store/ClienteExtintor.store'
import { useFieldControl } from '@/lib/Forms'
import { setCliente } from '@/src/Store/Cliente.store'
import { useSQLiteContext } from 'expo-sqlite'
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
    sucursales, sucursales_copy } = useAppSelector((state: RootState) => state.ClienteStore);



  const addSucursalesOffline=async()=>{


    const updateOrInsertClientes = async () => {
      const existingClientes = await dri.select().from(schema.Clientes).execute();
      
      const nuevosClientes = sucursales?.filter(s => 
        !existingClientes.some(e => e.id === s.id)
      );
    
      const clientesActualizados = sucursales?.filter(s =>
        existingClientes.some(e => e.id === s.id)
      );
    
      // Mapear nuevos clientes a la estructura correcta
      const objectDataNuevos = sucursales?.map(s => ({
       
        companyName: s.companyName,
        extintores: s.extintores,
        sucursales: s.matriz,
        id: s.id
      }));
    
      // Mapear clientes actualizados a la estructura correcta
      const objectDataActualizados = sucursales?.map(s => ({
        companyName: s.companyName,
        extintores: s.extintores,
        sucursales: s.matriz,
        id: s.id
      }));
    
      // Insertar nuevos clientes
      if (objectDataNuevos && objectDataNuevos.length > 0) {
        await dri.insert(schema.Sucursales).values(objectDataNuevos as any);
      }
    
      // Actualizar clientes existentes
      for (const cliente of objectDataActualizados!) {
        
        await dri.update(schema.Sucursales).set(cliente).where({ id: cliente.id }).execute();

      }
    };
    
    updateOrInsertClientes();
    


  }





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
        <TouchableOpacity onPress={() => { }}>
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
        value={search.search.value}
        onChangeText={(s) => searchHandle(s)} />
    </LayoutHeader><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>

        <View style={tw`flex-1 flex-row w-[350px]  bg-white rounded-lg items-center justify-start my-2  `}>

          <View style={tw`flex  items-start justify-between px-2 gap-2`}>
            <View style={tw`flex w-[340px] items-center border-b border-gray-300 justify-between`}>
              <Text style={tw`flex text-center text-lg text-[${colorpallet.blue}]`}>
                Detalles del Cliente
              </Text>
            </View>
            <Text style={tw`   `}>
              Razon Social: <Text style={tw`f text-lg`}>{comercialName}</Text>
            </Text>
            <Text style={tw`  `}>
              Nombre comercial: <Text style={tw`  text-lg`}>{companyName}</Text>
            </Text>
            <Text style={tw`   `}>
              Ejecutivo de cuenta: <Text style={tw` text-lg`}>{contactName}</Text>
            </Text>
            <Text style={tw`   `}>
              Sucursales: <Text style={tw` text-lg`}>{sucursales?.length}</Text>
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
              <Text style={tw` font-bold  `}>

                {s.companyName}
              </Text>
              <Text style={tw`   `}>
                Matriz: <Text style={tw`font-bold text-lg`}>{s.matriz ? `Si` : `No`}</Text>
              </Text>
              <Text style={tw`   `}>
                Extintores en sucursal: <Text style={tw`font-bold `}>{s.extintores}</Text>
              </Text>
            </TouchableOpacity>
          );
        })}

      </ScrollView>
    </>
  )
}

export default SucursalesClientes

const styles = StyleSheet.create({})