import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react'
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
import { required } from '@/lib/Rules'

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
    const [resetKey, setResetKey] = useState(0)
    const { showToast } = useAuth()
   


    const [anothervisible, setanothervisible] = useState<boolean>(false)
    const { idCLiente, officeId } = useAppSelector((state: RootState) => state.ClienteExtintor);
    const { counter } = useAppSelector((state: RootState) => state.ClienteStore);
    const { clientes } = useClientes()
    const { extinguishersData, loadMoreExtinguishers, searchExtinguisher, loadMinisExtinguishers,
        changevisiblestate, visible
    } = useExtinguisher(idCLiente, officeId)
    const { code } = useAppSelector((state: RootState) => state.RouteInternalSlice);
    const { start_native } = useAppSelector((state: RootState) => state.CameraSlice);
    const [extinguisher, setExtinguisher] = useState<Extintor>()

    const dispatch = useAppDispatch()

    //@ts-ignore

    const search = {
        tag: useFieldControl<string>("", [required]),
        fechafabricacion: useFieldControl<string>(""),
        search: useFieldControl<string>("", [required]),
        folio: useFieldControl<string>("", [required]),
        ubicacion: useFieldControl<string>("", [required]),
        fechamanufactura: useFieldControl<string>("", [required]),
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
            // dispatch(setCamera({ active: true, start_native: true }))

            search.tag.handleInputValue(foundCode as string)

        }
    }, [code])




    const fieldNames: Record<keyof ExtintorForm, string> = {
        labelCode: "Código de etiqueta",
        phDates: "Fechas PH",
        lastRecharge: "Última recarga",
        lastMaintenance: "Último mantenimiento",
        aditionalComment: "Comentario adicional",
        clientLocation: "Ubicación",
        clientFolio: "Folio del cliente",
        manufacturingDate: "Fecha de fabricación",
        status: "Estado",
        idExtinguisher: "ID del extintor",
        idOffice: "ID de la oficina",
        idClient: "ID del cliente",
        extinguisher: 'Extingidor'
    };

    // Función auxiliar para validar campos
    const getMissingFields = (
        data: ExtintorForm,
        extraValidations: { field: string | null | undefined; label: string }[] = []
    ): string[] => {
        const optionalFields: (keyof ExtintorForm)[] = ["aditionalComment"];

        const missing = Object.entries(data)
            .filter(([key, value]) =>
                !optionalFields.includes(key as keyof ExtintorForm) &&
                (value === null || value === undefined || value === "")
            )
            .map(([key]) => fieldNames[key as keyof ExtintorForm]);

        for (const check of extraValidations) {
            if (!check.field) missing.push(check.label);
        }

        return missing;
    };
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
        };

        const missingFields = getMissingFields(data, [
            { field: extinguisher?.id ? extinguisher.id.toString() : null, label: "Extintor" }
        ])

        if (missingFields.length > 0) {
            missingFields.forEach(field =>
                showToast(`Es obligatorio introducir una/o: ${field}`, "error")
            );
            return;
        }

        const isConnected = await checkInternetConnection();

        if (isConnected) {
            try {
                if (extinguisher?.description) {
                    const response = await ExtinguisherService.postExtinguishers(data);
                    //@ts-ignore
                    if (typeof response?.msg === "string") {
                        //@ts-ignore
                        showToast(response.msg, "error");
                    } else {
                        dispatch(setCliente({ counter: (counter as number) + 1 }));
                        resetSearch()
                        //@ts-ignore
                        showToast(response?.mnsg ?? "Extintor guardado correctamente", "info");
                        setanothervisible(false);
                        navigates("ExtintoresSucursal");
                    }

                } else {
                    showToast("Falta seleccionar el extintor", "danger")
                }

            } catch (error) {
                console.error("❌ Error en postExtinguishers:", error);
                showToast("Error al enviar los datos al servidor", "error");
            }
        } else {
            if (!idCLiente || !officeId || !search.folio.value || !search.ubicacion.value) {
                showToast("Faltan datos para guardar localmente", "danger");
                return;
            }

            const existingUsers = await dri.query.Extintores.findFirst({
                where: (fields, operators) =>
                    operators.eq(fields.description, extinguisher?.description as string),
            });

            const existingFolioWithTag = await dri.query.ExtintoresSucursalesTable.findFirst({
                where: (fields, op) =>
                    op.and(
                        op.eq(fields.folio, search.folio.value),
                        op.eq(fields.tag, search.tag.value),
                        op.eq(fields.idCliente, idCLiente),
                        op.eq(fields.idOffice, officeId)
                    )
            });

            if (existingFolioWithTag) {
                showToast('Ya existe un registro con ese folio', 'danger');
                return;
            }

            const offlineData = {
                client_name: clientes.find(x => x.client_id === idCLiente)?.comercialName ?? "",
                tag: search.tag.value,
                fechafabricacion: search.fechafabricacion.value,
                folio: search.folio.value,
                ubicacion: search.ubicacion.value,
                fechamanufactura: search.fechafabricacion.value,
                comentarios: search.coments.value,
                id_extintor: existingUsers?.id_false as number,
                ultima_recarga: search.lastrecharge.value,
                ultimo_mantenimiento: search.lastmaintenance.value,
                description: extinguisher?.description ?? "",
                ph: Array.isArray(search.ph.value) ? search.ph.value : [],
                idCliente: idCLiente,
                idOffice: officeId,
            };

            try {
                await dri.insert(schema.ExtintoresSucursalesTable).values(offlineData).execute();
                dispatch(setCliente({ counter: (counter as number) + 1 }));
                resetSearch()
                navigates("ExtintoresSucursal");
            } catch (error) {
                console.error("❌ Error en insert offline:", error);
                showToast("Error al guardar localmente", "danger");
            }
        }
    };





    const resetSearch = () => {

        search.tag.handleInputValue('')
        search.fechafabricacion.handleInputValue('')
        search.folio.handleInputValue('')
        search.ubicacion.handleInputValue('')
        search.coments.handleInputValue('')
        search.lastrecharge.handleInputValue('')
        search.lastmaintenance.handleInputValue('')
        search.ph.handleInputValue([''])
        setExtinguisher(undefined)
        setResetKey(prev => prev + 1)


    }














    return (
        <><LayoutHeader
            text='Nuevo Extintor'
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} /><ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>


                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-8  `}>
                    <View style={tw`flex flex-row  w-[240px] items-center justify-evenly  border-b-1`}>
                        <TextInput style={tw`bg-${colorpallet.secondary} w-[235px] px-4 mx-4 `} placeholder='Nueva etiqueta'
                            value={search.tag.value} onChangeText={(s) => search.tag.handleInputValue(s)} // Muestra el primer código escaneado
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
                        <CalendarPicker bool={false} formatted={s => {
                            if (s)
                                search.fechafabricacion.handleInputValue(s)

                        }} text='Fecha de fabricación' errorMessage='Es obligatorio introducir una fecha de fabricacion' resetKey={resetKey} />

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
                        <CalendarPicker bool={false} formatted={s => {
                            if (s)
                                search.lastrecharge.handleInputValue(convertToISO(s))

                        }} text='Última recarga' errorMessage='Es obligatorio introducir una ultima fecha de recarga'  resetKey={resetKey}/>

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <CalendarPicker bool={false} formatted={s => {
                            if (s)

                                search.lastmaintenance.handleInputValue(convertToISO(s))
                            else
                                search.lastmaintenance.handleInputValue(convertToISO(new Date().toString()))

                        }} text='Último mantenimiento' errorMessage='Es obligatorio introducir una fecha de ultimo mantenimiento' resetKey={resetKey}  />

                    </View>

                    <View style={tw`flex w-[350px] items-center justify-between border-b border-b-[${colorpallet.blue}] pt-4`}>
                        <Text style={tw`text-lg font-bold`}>Pruebas Hidrostáticas</Text>

                    </View>
                    {search.ph.value.map((l, index) => {
                        return (
                            <View key={index} style={tw`flex w-[350px]  items-center justify-around  `}>

                                <CalendarPicker bool={false} formatted={s => {
                                    const updatedPh = [...search.ph.value]
                                    if (s) {
                                        updatedPh[index] = convertToISO(s)

                                        search.ph.handleInputValue(updatedPh)

                                    }

                                }} text={`Prueba Hidrostatica ${index + 1}`} errorMessage='Es  obligatorio introducir una PH'  resetKey={resetKey} />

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