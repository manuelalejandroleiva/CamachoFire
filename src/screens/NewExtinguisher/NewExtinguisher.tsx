import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import ArrowBack from '@/src/Icons/ArrowBack'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import TextInput from '@/src/Components/TextInput/TextInput'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { CustomDropdown as DropDown } from '@/src/Components/DropDown/Dropdown'
import { Modals } from '@/src/Components/Modal'
import AccountCircle from '@/src/Icons/AccountCircle'
import { useFieldControl } from '@/lib/Forms'
import Search from '@/src/Icons/Search'
import SearchIcon from '@/src/Icons/Search'

import { Calendar, LocaleConfig } from 'react-native-calendars';
import DateTimepicker from "@react-native-community/datetimepicker"
import CalendarPicker from '@/src/Components/Calendar/Calendar'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { setRouteInternalDigital } from '@/src/Store/IntenalRoute.store'
import { RootState } from '@/src/Store/store'
import { navigates } from '@/RootNavigation'
import { setCamera } from '@/src/Store/Camera.store'
import { useExtinguisher } from '@/src/Hooks/useExtinguisher'
import { checkInternetConnection, convertToISO } from '@/lib/Outputs'
import { ExtintorForm } from '@/src/Interfaces/ExtinguisherInterface'
import ExtinguisherService from '@/src/services/Extinguisher.service'
import { useAuth } from '@/src/Hooks/useAuth'
import { setClienteExtintor } from '@/src/Store/ClienteExtintor.store'
import { setCliente } from '@/src/Store/Cliente.store'
import { useFocusEffect, useRoute } from '@react-navigation/native'
import CircleYellow from '@/src/Icons/CircleYellow'
import Circlegray from '@/src/Icons/CircleGray'
import { useSQLiteContext } from 'expo-sqlite'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import *  as schema from '@/db/schema'
import { useToast } from 'react-native-toast-notifications'
import { useClientes } from '@/src/Hooks/useClientes'

export interface DataModel {
    id?: number,
    name?: string
}

interface Extintor {
    id: number,
    description: string
}

export interface Ph {
    date: string
}
const NewExtinguisher = () => {
    const { handlegoBack } = useGoBack()
    const db = useSQLiteContext()

    const dri = drizzle(db, { schema })
    const { showToast } = useAuth()


    const [anothervisible, setanothervisible] = useState<boolean>(false)
    const { idCLiente, officeId } = useAppSelector((state: RootState) => state.ClienteExtintor);
    const { counter } = useAppSelector((state: RootState) => state.ClienteStore);
    const { clientes} = useClientes()
    const { extinguishersData, loadMoreExtinguishers, searchExtinguisher, loadMinisExtinguishers,
        changevisiblestate, visible
    } = useExtinguisher(idCLiente, officeId)
    const { code } = useAppSelector((state: RootState) => state.RouteInternalSlice);
    const { start } = useAppSelector((state: RootState) => state.CameraSlice);
    const [extinguisher, setExtinguisher] = useState<Extintor>()

    const dispatch = useAppDispatch()
    
    //@ts-ignore

    const search = {
        tag: useFieldControl<string>(""),
        fechafabricacion: useFieldControl<string>(""),
        search: useFieldControl<string>(""),
        folio: useFieldControl<string>(""),
        ubicacion: useFieldControl<string>(""),
        fechamanufactura: useFieldControl<string>(""),
        coments: useFieldControl<string>(""),
        lastrecharge: useFieldControl<string>(""),
        lastmaintenance: useFieldControl<string>(""),
        ph: useFieldControl<string[]>([''])

    }


    const handlePh = () => {
        search.ph.handleInputValue([...search.ph.value, ""])
    }
    useEffect(() => {
        if (code && code.length > 0) {
            const foundCode = [...code].reverse().find(s => s.name === "NEX")?.code
            dispatch(setCamera({active:true,start:true}))

            search.tag.handleInputValue(foundCode as string)
        }
    }, [code])





    const postExtinguisher = async () => {
        const data: ExtintorForm = {
            labelCode: search.tag.value,
            phDates: search.ph.value,
            lastRecharge: search.lastrecharge.value,
            lastMaintenance: search.lastmaintenance.value,
            aditionalComment: search.coments.value,
            clientLocation: search.ubicacion.value,
            clientFolio: search.folio.value,
            manufacturingDate: search.fechafabricacion.value,
            status: 1,
            idExtinguisher: extinguisher?.id as number,
            idOffice: officeId as number,
            idClient: idCLiente as number
        }
        const isConnected = await checkInternetConnection();
        if (isConnected) {
            try {
                const request = await ExtinguisherService.postExtinguishers(data);
                //@ts-ignore
                if (request && typeof request.msg === "string") {
                    //@ts-ignore
                    showToast(request.msg ?? "Hubo un error", "error");
                } else {
                    dispatch(setCliente({ counter: counter as number + 1 }))
                    //@ts-ignore
                    showToast(request.mnsg as string, "info"); // Fallback message
                    setanothervisible(false)
                    navigates("ExtintoresSucursal");

                }
            } catch (error) {
                console.error("❌ Error en postExtinguishers:", error);
            }


        } else {

            const existingUsers = await dri.query.Extintores.findFirst({
                where: (fields, operators) => operators.eq(fields.description, extinguisher?.description as string),
            });

            if (idCLiente != null && officeId != null && search.folio.value && search.ubicacion.value) {
                const extinguisherFolio = await dri.query.ExtintoresSucursalesTable.findFirst({
                  where: (fields, operator) => operator.and(
                    operator.eq(fields.folio, search.folio.value),
                    operator.eq(fields.idCliente, idCLiente),
                    operator.eq(fields.idOffice, officeId)
                  )
                });
                const data = {
                    client_name:clientes.find(x=>x.client_id==idCLiente)?.comercialName as string,
                    tag: search.tag.value,
                    fechafabricacion: search.fechafabricacion.value,
                    folio: search.folio.value,
                    ubicacion: search.ubicacion.value,
                    fechamanufactura: search.fechafabricacion.value,
                    comentarios: search.coments.value,
                    id_extintor: existingUsers?.id_false as number,
                    ultima_recarga: search.lastrecharge.value,
                    ultimo_mantenimiento: search.lastmaintenance.value,
                    description:extinguisher?.description as string,
                    ph: Array.isArray(search.ph.value) ? search.ph.value : [],
                    idCliente: idCLiente as number,
                    idOffice: officeId as number,
                };
                
                try {
                    if (!extinguisherFolio) {
                        await dri.insert(schema.ExtintoresSucursalesTable).values(data).execute();
                        dispatch(setCliente({ counter: counter as number + 1 }));
                        navigates("ExtintoresSucursal");
    
                    } else {
                        showToast('Ya existe un registro con ese folio', 'danger')
                    }
    
                } catch (error) {
                    showToast("❌ Error al insertar:", "danger");
                }
              
                // Usar extinguisherFolio...
              } else {
                console.warn("Faltan valores requeridos: folio, idCliente o officeId");
              }
           





        }




    }






    useFocusEffect(
        useCallback(() => {
            if (start) {
                search.tag.handleInputValue('');
                search.ph.handleInputValue(['']);
                search.lastrecharge.handleInputValue('');
                search.coments.handleInputValue('');
                search.fechafabricacion.handleInputValue('');
                search.fechamanufactura.handleInputValue('');
                search.folio.handleInputValue('');
                search.ubicacion.handleInputValue('');
                setExtinguisher({ description: '', id: 0 });
            }
        }, [start])
    );









    return (
        <><LayoutHeader
            text='Nuevo Extintor'
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} /><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>


                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-8  `}>
                    <View style={tw`flex flex-row  w-[240px] items-center justify-evenly  border-b-1`}>
                        <TextInput style={tw`bg-${colorpallet.secondary} w-[235px] px-4 mx-4 `} placeholder='Nueva etiqueta'
                            value={search.tag.value} onChangeText={(s) => search.tag.handleInputValue(s)}// Muestra el primer código escaneado
                        />
                        <TouchableOpacity style={tw`flex w-[45px] h-[45px] bg-white rounded-lg border items-center justify-center  mx-2 `}
                            onPress={() => {
                                dispatch(setCamera({ active: true }))
                                dispatch(setRouteInternalDigital({ route: 'NewExtinguisher', name: 'NEX' }))

                                navigates('Qrcode');
                            }}>
                            <Image source={require('@/assets/img/qr_code_scanner.png')} />

                        </TouchableOpacity>
                    </View>


                    <View style={tw`flex w-[340px] items-center border-gray-300 justify-between border-b-1`}>
                        <Text style={tw`flex text-center text-lg text-gray-400 w-[290px]`}>
                            Antes realizar el escaneo, favor de pegar la etiqueta en el cuerpo del extintor.

                        </Text>


                    </View>





                </View>

                <View style={tw`flex w-[350px] justify-start  bg-white rounded-lg border-black shadow-lg   `}>

                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}]`}>
                        <Text style={tw`text-lg font-bold`}>Extintor</Text>

                    </View>


                    <View style={tw`flex w-[350px] items-center justify-around pt-4`}>

                        <DropDown
                            border
                            save
                            autoCorrect={false}
                            widthbottom={141}
                            loading={false}
                            value={!visible ? extinguisher?.description : ""}
                            placeholder='Extintor'
                            data={[
                                { label: 'Enero', value: 'Enero' },
                                { label: 'Febrero', value: 'Febrero' },
                            ]}
                            onPress={changevisiblestate}


                        />


                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around bottom-4 `}>
                        <CalendarPicker formatted={s => {

                            if (s)
                                search.fechafabricacion.handleInputValue(s)
                            else
                                search.fechafabricacion.handleInputValue('')
                        }} text='Fecha de fabricación' />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} label={`Folio del cliente`}
                            onChangeText={(s) => search.folio.handleInputValue(s)} value={search.folio.value} />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} multiline label={"Ubicación del cliente"} numberOfLines={8} scrollEnabled
                            onChangeText={(s) => search.ubicacion.handleInputValue(s)} value={search.ubicacion.value} />

                    </View>






                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}]`}>
                        <Text style={tw`text-lg font-bold`}>Servicios</Text>

                    </View>

                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <CalendarPicker formatted={s => {
                            if (s)
                                search.lastrecharge.handleInputValue(convertToISO(s))
                            else
                                search.lastrecharge.handleInputValue('')
                        }} text='Última recarga' />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <CalendarPicker formatted={s => {
                            if (s)

                                search.lastmaintenance.handleInputValue(convertToISO(s))
                            else
                                search.lastmaintenance.handleInputValue('')
                        }} text='Último mantenimiento' />

                    </View>

                    <View style={tw`flex w-[350px] items-center justify-between border-b border-b-[${colorpallet.blue}] pt-4`}>
                        <Text style={tw`text-lg font-bold`}>Pruebas Hidrostáticas</Text>

                    </View>
                    {search.ph.value.map((l, index) => {
                        return (
                            <View key={index} style={tw`flex w-[350px]  items-center justify-around  `}>

                                <CalendarPicker formatted={s => {
                                    const updatedPh = [...search.ph.value]
                                    if (s) {
                                        updatedPh[index] = convertToISO(s)

                                        search.ph.handleInputValue(updatedPh)

                                    }

                                }} text={`Prueba Hidrostatica ${index + 1}`} />

                            </View>

                        )
                    })}
                    <View style={tw`flex w-[350px] items-center justify-center my-4`}>
                        <Button
                            color={colorpallet.orange}

                            text='Agregar prueba +'
                            style={tw`w-[200px] pt-8`}
                            onPress={handlePh} />

                    </View>


                    <View style={tw`flex w-[350px]  items-center justify-around pt-4  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 h-[100px] `}
                            onChangeText={(s) => search.coments.handleInputValue(s)}
                            multiline numberOfLines={8} label={'Comentarios Adicionales'} scrollEnabled value={search.coments.value} />

                    </View>








                </View>
                {/* Hacer un modal que diga que confirme si esta seguro que los datos estan correctos */}
                <View style={tw`flex-1 w-[350px]`}>
                    <Button
                        color={colorpallet.green}

                        text='Agregar extintor +'
                        style={tw`w-[350px] pt-8 `} onPress={postExtinguisher} />

                </View>






            </ScrollView>


            <Modals heigt='120' stateappear={visible}  >
                <View style={tw`flex w-full flex-row h-[40px] items-start justify-start  border-b border-b-[${colorpallet.blue}]`} >
                    <TouchableOpacity style={tw`w-[100px]`} onPress={changevisiblestate}>
                        <Text style={tw`text-gray-400 text-lg  `}>
                            Cancelar
                        </Text>

                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Text style={tw`text-[${colorpallet.primary}] text-lg font-bold  `}>
                            Extintor
                        </Text>

                    </TouchableOpacity>

                    <TouchableOpacity style={tw`flex w-[180px] items-end justify-end`} onPress={changevisiblestate}>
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
                        onChangeText={(s) => searchExtinguisher(s)}
                    />

                </View>

                <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw`  w-full flex-grow bg-white`} onScrollEndDrag={loadMoreExtinguishers}
                >
                    {extinguishersData?.map((s, t) => {
                        return (
                            <TouchableOpacity key={`${s.id ?? 'key'}_${t}`} style={tw`flex w-full flex-row py-2 px-4`} onPress={() => setExtinguisher({
                                description: s.description,
                                id: s.id,
                            })} >
                                <View style={tw`flex flex-row w-full items-center justify-between`}>
                                    {s.id === extinguisher?.id ?
                                        <><Text style={tw`text-black font-bold`}>
                                            {s.description}</Text>
                                            <View style={tw`flex  items-center justify-end`}>
                                                <CircleYellow />
                                            </View></> :
                                        <><Text style={tw`text-black `}>
                                            {s.description}</Text>
                                            <View style={tw`flex  items-center justify-end`}>
                                                <Circlegray />
                                            </View></>}
                                </View>


                            </TouchableOpacity>


                        )
                    })}
                </ScrollView>



            </Modals>
            <Modals heigt='40' stateappear={anothervisible}  >


                <View style={tw`flex w-full items-center justify-around`}>
                    <Text style={tw`text-[${colorpallet.blue}] text-lg`}>Deseas continuar despues de haber revisado todo</Text>

                </View>


                <View style={tw`flex flex-row w-full items-center justify-end `}>
                    <TouchableOpacity style={tw`flex w-[250px] items-end justify-end px-4 `} onPress={() => setanothervisible(!anothervisible)}
                    >
                        <Text style={tw`font-bold text-lg text-[${colorpallet.primary}]`}>Cancelar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={tw`flex w-[250px] items-end justify-end px-4 pb-4`} onPress={postExtinguisher}
                    >
                        <Text style={tw`font-bold text-lg text-[${colorpallet.primary}]`}>Continuar</Text>
                    </TouchableOpacity>


                </View>



            </Modals>




        </>
    )
}

export default NewExtinguisher

const styles = StyleSheet.create({})