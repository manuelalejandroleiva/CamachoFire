import { StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader';
import HamburguerMenu from '@/src/Icons/HamburguerMenu';
import Bell from '@/src/Icons/Bell';
import { navigates } from '@/RootNavigation';
import { tw } from '@/lib';
import useGoBack from '@/src/Hooks/GoBack';
import TextInput from '@/src/Components/TextInput/TextInput';
import AccountCircle from '@/src/Icons/AccountCircle';
import { colorpallet } from '@/src/Components/color/color';
import SearchIcon from '@/src/Icons/Search';
import { ScrollView } from 'react-native-gesture-handler';
import ClienteService from '@/src/services/Clientes.service';
import { CompanyData, Office, ResponseCLient } from '@/src/Interfaces/ClientInterface';
import { useClientes } from '@/src/Hooks/useClientes';
import { useFieldControl } from '@/lib/Forms';
import { useAppDispatch } from '@/src/Store/hooks';
import { setCliente } from '@/src/Store/Cliente.store';
import { setClienteExtintor } from '@/src/Store/ClienteExtintor.store';
import { useSQLiteContext } from 'expo-sqlite'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import *  as schema from '@/db/schema'

const CatalogoClientes = () => {
    const { toggleDrawers } = useGoBack();
    const dispatch = useAppDispatch()
    const { clientes, searchClientesSU, loadMoreClientes } = useClientes()
    const fieldform = {
        search: useFieldControl<string>('', [])
    }



    const db = useSQLiteContext()

    const dri = drizzle(db, { schema })


    const searchclientes = (client: string) => {
        searchClientesSU(client)
    }

    const dispatchClienteProperties = async (data: CompanyData) => {
        dispatch(setCliente({
            ...data, // Spreads the properties of the data object
            contactName: data.contactName as string,
            sucursales: data.offices.map(office => ({
                id: office.id,
                companyName: office.companyName || '', // Handle case where companyName could be null,
                extintores: 0,
                matriz: office.parentOffice ? true : false
            })),
            sucursales_copy: data.offices.map(office => ({
                id: office.id,
                companyName: office.companyName || '', // Handle case where companyName could be null,
                extintores: 0,
                matriz: office.parentOffice ? true : false
            })),
        }));
        const existingClientes = await dri.select().from(schema.Sucursales).execute();
        // Filtrar clientes que no existen en la base de datos
        const nuevosC = data.offices?.filter(s =>
            existingClientes.some(e => e.cantidad_sucursales === s.id)
        );
        if (nuevosC.length) {
            for (const sucursal of data.offices) {
                await dri.update(schema.Sucursales)
                    .set({
                        description: sucursal.companyName || '', // Handle case where companyName could be null
                        matriz: 'false', // Convert matriz to string if needed
                        extintores_sucursal: sucursal.id,
                        cantidad_sucursales: data.offices.length + 1
                    }).where(
                        //@ts-ignore
                        { cantidad_sucursales: sucursal.id })
                    .execute();
            }
        } else {           

            // Insert new records after the existing ones
            await Promise.all(
                data.offices.map((s) => {
                    //@ts-ignore
                    return dri.insert(schema.Sucursales).values({
                        //@ts-ignore
                        id: s.id,
                        description: s.companyName || '', // Handle case where companyName could be null
                        matriz: false, // Convert matriz to string if needed
                        extintores_sucursal: s.parentOffice ? true : false,
                        cantidad_sucursales: data.offices.length // Increment based on existing records count
                    }).execute();
                })
            );

        }

        dispatch(setClienteExtintor({ idCLiente: data.id }))
      
    }
    return (
        <>
            <LayoutHeader
                text="Catálogo de clientes"
                leftIcon={
                    <TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                        <HamburguerMenu color="white" />
                    </TouchableOpacity>
                }
            >
                <TextInput
                    type="user"
                    leftIcon={<SearchIcon />}
                    style={[tw`rounded rounded-lg border-2 w-[350px]`, { borderBottomWidth: 1, borderBottomColor: colorpallet.primary }]}
                    placeholder="Search"
                    placeholderTextColor={colorpallet.primary}
                    value={fieldform.search.value}
                    onChangeText={(s) => searchclientes(s)}
                />
            </LayoutHeader>

            <ScrollView
                nestedScrollEnabled
                contentContainerStyle={tw`flex w-full items-center justify-between`}
                onScrollEndDrag={() => loadMoreClientes()}


            >
                {clientes && clientes.length > 0 ? (
                    clientes.map((s, index) => (
                        <TouchableOpacity
                            key={`${s.id ?? 'key'}_${index}`}
                            style={tw`flex flex-row w-[350px] bg-white rounded-lg items-center justify-start my-2 shadow-lg`}
                            onPress={() => {
                                dispatchClienteProperties(s)
                                navigates('SucursalesCliente');
                            }}
                        >
                            <View style={tw`flex items-start justify-between px-2 gap-2`}>
                                <Text style={tw`text-gray-700 font-bold text-xl`}>{s.comercialName || '-'}</Text>
                                <Text style={tw`text-gray-600 font-bold`}>{s.companyName || '-'}</Text>
                                <Text style={tw`text-gray-600 font-semibold`}>Ejecutivo de cuenta: {s.contactName || '-'}</Text>
                                <Text style={tw`text-gray-600 font-bold`}>Sucursales: {s.offices.length || '-'}</Text>
                            </View>
                        </TouchableOpacity>
                    ))
                ) : (
                    // This will be shown when clients are loading or no clients are available
                    <View style={tw`flex-grow-1 w-full h-full items-center justify-center`}>
                        <ActivityIndicator size="large" color="#0000ff" />
                        <Text style={tw`font-bold text-lg mt-4`}>Cargando Clientes</Text>
                    </View>
                )}
            </ScrollView>
        </>
    );
};

export default CatalogoClientes;

const styles = StyleSheet.create({});
