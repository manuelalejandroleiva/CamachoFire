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
import { CompanyData, ResponseCLient } from '@/src/Interfaces/ClientInterface';
import { useClientes } from '@/src/Hooks/useClientes';
import { useFieldControl } from '@/lib/Forms';

const CatalogoClientes = () => {
    const { toggleDrawers } = useGoBack();
    const { clientes, searchClientesSU } = useClientes()
    const fieldform = {
        search: useFieldControl<string>('', [])
    }


    const searchclientes = (client: string) => {
        searchClientesSU(client)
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
                contentContainerStyle={tw`flex-grow-1 w-full items-center justify-between`}
            >
                {clientes && clientes.length > 0 ? (
                    clientes.map((s) => (
                        <TouchableOpacity
                            key={s.id}
                            style={tw`flex-1 flex-row w-[350px] bg-white rounded-lg items-center justify-start my-2 shadow-lg`}
                            onPress={() => navigates('SucursalesCliente')}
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
