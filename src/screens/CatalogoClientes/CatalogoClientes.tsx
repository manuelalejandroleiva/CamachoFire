import { StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader';
import HamburguerMenu from '@/src/Icons/HamburguerMenu';

import { navigates } from '@/RootNavigation';
import { tw } from '@/lib';
import useGoBack from '@/src/Hooks/GoBack';
import TextInput from '@/src/Components/TextInput/TextInput';
import AccountCircle from '@/src/Icons/AccountCircle';
import { colorpallet } from '@/src/Components/color/color';
import SearchIcon from '@/src/Icons/Search';
import { ScrollView } from 'react-native-gesture-handler';

import { CompanyData, Office, ResponseCLient } from '@/src/Interfaces/ClientInterface';
import { useClientes } from '@/src/Hooks/useClientes';
import { useFieldControl } from '@/lib/Forms';
import { useAppDispatch } from '@/src/Store/hooks';
import { setCliente } from '@/src/Store/Cliente.store';
import { setClienteExtintor } from '@/src/Store/ClienteExtintor.store';
import { useSQLiteContext } from 'expo-sqlite'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import *  as schema from '@/db/schema'
import { checkInternetConnection } from '@/lib/Outputs';
import { Datum } from '@/src/Interfaces/ClientLightInterface';


const CatalogoClientes = () => {
  const { toggleDrawers } = useGoBack();
  const [element, setElement] = useState<number>(0)
  const [company, setCompany] = useState<CompanyData>()
  const dispatch = useAppDispatch()
  const { clientes, searchClientesSU, loadMoreClientes, loading, loadPreviousClientes, scrollRef } = useClientes()
  const fieldform = {
    search: useFieldControl<string>('', [])
  }




  const db = useSQLiteContext()

  const dri = drizzle(db, { schema })


  const searchclientes = (client: string) => {
    searchClientesSU(client)
  }




  const dispatchClienteProperties = useCallback(
    async (data: CompanyData) => {
      try {
        const isConnected = await checkInternetConnection();

        // Helper to sanitize dates
        const sanitizeDate = (date: any) =>
          date instanceof Date ? date.toISOString() : (typeof date === 'string' ? date : null);

        // Helper to map office data into sucursales format
        const mapOfficesToSucursales = (offices: any[] = []) =>
          offices.map(office => ({
            id: office.id || 0,
            companyName: office.companyName || '',
            extintores: office.extinguishersCount,
            matriz: office.parentOffice,
          }));

        // Default structure shared in both cases
        const basePayload = {
          ...data,
          id: data.id || 0,
          contactName: data.contactName || '',
          comercialName: data.comercialName || '',
          createdAt: sanitizeDate(data.createdAt),
          updatedAt: sanitizeDate(data.updatedAt),
        };

        if (isConnected) {
          const sucursales = mapOfficesToSucursales(data.offices ?? []);

          dispatch(setClienteExtintor({ idCLiente: data.id as number }));
          dispatch(
            setCliente({
              ...basePayload,
              sucursales,
              sucursales_copy: [...sucursales],
            })
          );
        } else {
          const localClients = (await dri.select().from(schema.Sucursales).execute())
            .filter(x => x.sucursales_clientes === data.id);

          const clienteIds = localClients.map(s => s.sucursal_id);

          const extinguisherClients = (await dri.select().from(schema.ExtintoresSucursalesTable).execute())
            .filter(x => x.idCliente === data.client_id && clienteIds.includes(x.idOffice));


          const sucursales = localClients.map(client => ({
            id: client.sucursal_id || 0,
            companyName: client.company_name || '',
            extintores: extinguisherClients.length,
            matriz: client.matriz,
          }));

          dispatch(setClienteExtintor({ idCLiente: data.client_id as number }));
          dispatch(
            setCliente({
              ...basePayload,
              //@ts-ignore
              sucursales,
              //@ts-ignore
              sucursales_copy: [...sucursales],
            })
          );
        }
      } catch (error) {
        console.log('Error in dispatchClienteProperties:', error);
      }
    },
    [checkInternetConnection, dispatch, dri, setCliente, setClienteExtintor]
  );



  useEffect(() => {
    if (company) {
      dispatchClienteProperties(company as CompanyData);
    }
  }, [dispatchClienteProperties, company]);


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
          style={[tw`rounded rounded-lg border-2 w-[328px] `, { borderBottomWidth: 1, borderBottomColor: colorpallet.primary }]}
          placeholder="Buscar"
          placeholderTextColor={colorpallet.primary}
          value={fieldform.search.value}
          onChangeText={(s) => searchclientes(s)} 
        />
      </LayoutHeader>

      <View style={tw`flex w-full items-start justify-start px-6`}>
        <Text style={tw`font-normal text-md `}>Total de Clientes: {clientes.length}</Text>

      </View>

      <View style={tw`flex-1 relative`}>



        <ScrollView
          ref={scrollRef}
          nestedScrollEnabled
          contentContainerStyle={tw`w-full items-center justify-between pt-4 pb-20`}
          onScroll={({ nativeEvent }) => {
            const { contentOffset, layoutMeasurement, contentSize } = nativeEvent;

            if (contentOffset.y + layoutMeasurement.height >= contentSize.height - 10) {
              loadMoreClientes();
            }

            if (contentOffset.y <= 10) {
              loadPreviousClientes();
            }
          }}
        >
          {clientes && clientes.length > 0 ? (
            clientes.sort().map((s: Datum, index) => (
              <TouchableOpacity
                key={`${s.id ?? 'key'}_${index}`}
                style={tw`flex flex-row w-[350px] bg-white rounded-lg items-center justify-start my-2 shadow-lg`}
                onPress={() => {
                  //@ts-ignore
                  setCompany(s);
                  navigates('SucursalesCliente');
                }}
              >
                <View style={tw`px-2 gap-2 mb-2`}>
                  <Text style={tw`text-black font-bold text-xl`}>{s.comercialName || '-'}</Text>
                  <Text style={tw`text-black`}>{s.companyName || '-'}</Text>
                  <Text style={tw`text-black`}>Ejecutivo de cuenta: {s.contactName || '-'}</Text>
                  <Text style={tw`text-black`}>Sucursales: {s.offices?.length || 0}</Text>
                </View>
              </TouchableOpacity>
            ))
          ) : loading ? (
            <ActivityIndicator style={tw`mt-10`} />
          ) : (
            <View style={tw`w-full h-full items-center justify-center py-10`}>
              <Text style={tw`text-black`}>No hay clientes</Text>
            </View>
          )}
        </ScrollView>
      </View>
    </>
  );
};

export default CatalogoClientes;

const styles = StyleSheet.create({});
