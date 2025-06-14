import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import CalendarPicker from '@/src/Components/Calendar/Calendar'
import { useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store/store'
import TextInput from '@/src/Components/TextInput/TextInput'
import { CustomDropdown as Dropdown } from '@/src/Components/DropDown/Dropdown'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { Contactos } from '@/src/Interfaces/ExtinguisherInterface'

import GetLocation from 'react-native-get-location';

interface Latitude {
    longitud: number;
    latitude: number;
}



const NewExtinguisherSucursal = () => {
    const { handlegoBack } = useGoBack()
    const [measures,setMeasures]=useState<Latitude>({
        longitud: 0,
        latitude: 0
    })
    const { companyName } = useAppSelector((state: RootState) => state.ClienteStore);
    const [visible, setVisible] = useState<boolean>(false)
    const changevisiblestate = () => setVisible(!visible)
    const [contactos, setContactos] = useState<Contactos[]>([{
        nombre: "",
        tipo_contacto: "",
        email: "",
        phone: "",
        extension: 0,
        cellular: "",
        comentarios: ""
    }

    ])
    const handlenewContactos = () => {
        setContactos([...contactos, {
            nombre: "",
            tipo_contacto: "",
            email: "",
            phone: "",
            extension: 0,
            cellular: "",
            comentarios: ""
        }])

    }
    const removeContactos = (contact: number) => {
        const newContactos = [...contactos];
        newContactos.splice(contact, 1)
        setContactos([...newContactos])
    }


    const getCoordenates=async()=>{
        // Aquí puedes implementar la lógica para obtener las coordenadas
        // Por ejemplo, usando la API de geolocalización del dispositivo
        const { latitude, longitude } = await GetLocation.getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 60000,
        });

        // Actualiza el estado con las coordenadas obtenidas
        setMeasures({ latitude, longitud: longitude });

    }

    
    return (
        <><LayoutHeader
            text='Nueva Sucursal'
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} />
            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex-grow  w-full items-center justify-between z-20`}>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-8  `}>
                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}]`}>
                        <Text style={tw`text-lg text-[${colorpallet.blue}] font-bold`}>Sucursal</Text>

                    </View>

                    <View style={tw`flex w-[350px]  items-center justify-around pt-4 `}>
                        <CalendarPicker formatted={s => {
                            console.log(s)
                        }} disable text='Razon Social' textbottom={companyName} />

                    </View>


                    <View style={tw`flex w-[350px]  items-center justify-around pt-4 `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Nombre de la sucursal" />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Calle" />

                    </View>
                    <View style={tw`flex w-[350px] flex-row items-center justify-around`}>
                        <TextInput style={tw`w-[150px] px-8`} label="Numero exterior" />
                        <TextInput style={tw`w-[150px] px-4 ml-2`} label="Numero interior" />
                    </View>

                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Colonia" />

                    </View>

                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Codigo postal" />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Localidad" />

                    </View>
                    <View style={[tw`flex w-[320px]  items-center justify-around  `, { zIndex: 10 }]}>
                        <Dropdown


                            autoCorrect={false}

                            widthbottom={300}
                            loading={false}
                            save
                            value={""}

                            placeholder='Ciudad'
                            style={tw`px-4 mx-4 `}
                            data={[
                                { label: 'Ciudad de México', value: 'Ciudad de México' },
                                { label: 'Guadalajara', value: 'Guadalajara' },
                                { label: 'Monterrey', value: 'Monterrey' },
                                { label: 'Puebla', value: 'Puebla' },
                                { label: 'Tijuana', value: 'Tijuana' },
                                { label: 'Mérida', value: 'Mérida' },
                                { label: 'Cancún', value: 'Cancún' },
                                { label: 'León', value: 'León' },

                            ]}

                            onPress={changevisiblestate}


                        />

                    </View>
                    <View style={[tw`flex w-[320px]  items-center justify-around  `, { zIndex: 8 }]}>
                        <Dropdown


                            autoCorrect={false}
                            widthbottom={300}
                            loading={false}
                            save
                            value={""}
                            placeholder='Estado'
                            style={tw`px-4 mx-4 z-`}
                            data={[
                                { label: 'Ciudad de México', value: 'Ciudad de México' },
                                { label: 'Guadalajara', value: 'Guadalajara' },
                                { label: 'Monterrey', value: 'Monterrey' },
                                { label: 'Puebla', value: 'Puebla' },
                                { label: 'Tijuana', value: 'Tijuana' },

                            ]}

                            onPress={changevisiblestate}


                        />

                    </View>
                    <View style={[tw`flex w-[320px]  items-center justify-around  `, { zIndex: 6 }]}>
                        <Dropdown
                            autoCorrect={false}
                            widthbottom={300}
                            loading={false}
                            save
                            value={""}
                            placeholder='Pais'
                            style={tw`px-4 mx-4 `}
                            data={[
                                { label: 'Ciudad de México', value: 'Ciudad de México' },
                                { label: 'Guadalajara', value: 'Guadalajara' },
                                { label: 'Monterrey', value: 'Monterrey' },
                                { label: 'Puebla', value: 'Puebla' },
                                { label: 'Tijuana', value: 'Tijuana' },

                            ]}

                            onPress={changevisiblestate}


                        />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Telefono" />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Correo electrónico" />

                    </View>


                </View>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg  `}>
                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}]`}>
                        <Text style={tw`text-lg`}>Datos del Pago</Text>

                    </View>

                    <View style={[tw`flex w-[320px]  items-center justify-around pt-8  `, { zIndex: 10 }]}>
                        <Dropdown


                            autoCorrect={false}

                            widthbottom={300}
                            loading={false}
                            save
                            value={""}

                            placeholder='Forma de pago'
                            style={tw`px-4 mx-4 `}
                            data={[
                                { label: 'Efectivo', value: 'Efectivo' },
                                { label: 'Tarjeta de crédito', value: 'Tarjeta de crédito' },
                                { label: 'Tarjeta de débito', value: 'Tarjeta de débito' },
                                { label: 'Transferencia bancaria', value: 'Transferencia bancaria' },
                                { label: 'Pago móvil', value: 'Pago móvil' },
                                { label: 'PayPal', value: 'PayPal' },
                                { label: 'Criptomonedas', value: 'Criptomonedas' },
                                { label: 'Cheques', value: 'Cheques' },
                                { label: 'Pago contra reembolso', value: 'Pago contra reembolso' },
                                { label: 'Financiamiento', value: 'Financiamiento' },


                            ]}

                            onPress={changevisiblestate}


                        />

                    </View>

                    <View style={[tw`flex w-[320px]  items-center justify-around   `, { zIndex: 10 }]}>
                        <Dropdown


                            autoCorrect={false}

                            widthbottom={300}
                            loading={false}
                            save
                            value={""}

                            placeholder='Método de pago'
                            style={tw`px-4 mx-4 `}
                            data={[
                                { label: 'Efectivo', value: 'Efectivo' },
                                { label: 'Tarjeta de crédito', value: 'Tarjeta de crédito' },
                                { label: 'Tarjeta de débito', value: 'Tarjeta de débito' },
                                { label: 'Transferencia bancaria', value: 'Transferencia bancaria' },
                                { label: 'Pago móvil', value: 'Pago móvil' },
                                { label: 'PayPal', value: 'PayPal' },
                                { label: 'Criptomonedas', value: 'Criptomonedas' },
                                { label: 'Cheques', value: 'Cheques' },
                                { label: 'Pago contra reembolso', value: 'Pago contra reembolso' },
                                { label: 'Financiamiento', value: 'Financiamiento' },


                            ]}

                            onPress={changevisiblestate}


                        />

                    </View>


                </View>
                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg mt-4 `}>
                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}]`}>
                        <Text style={tw`text-lg`}>Geolocalización</Text>




                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around pt-4 `}>
                        <CalendarPicker formatted={s => {
                            console.log(s)
                        }} textbottom={measures?.latitude.toString()} disable text='Latitud' />

                    </View>

                    <View style={tw`flex w-[350px]  items-center justify-around pt-4 `}>
                        <CalendarPicker formatted={s => {
                            console.log(s)
                        }} disable text='Longitud' textbottom={measures?.longitud.toString()} />

                    </View>

                    <View style={tw`flex-1 w-[350px] pt-2`}>
                        <Button
                            color={colorpallet.orange}

                            text='CAPTURAR GEOLOCALIZACION'
                            style={tw`w-[350px] pt-2 uppercase`} onPress={ getCoordenates} />

                    </View>
                    <View style={tw`flex w-full items-start justify-start pt-4 `}>
                        {["Imagen de sucursal"].map((item, index) => (
                            <View key={index} style={tw`flex flex-row w-full items-center justify-start my-2`}>
                                <TouchableOpacity style={tw`flex items-start justify-start px-2`}>
                                    <Image source={require('@/assets/img/imagen.png')} />
                                </TouchableOpacity>
                                <View style={tw`flex w-[250px] items-center justify-center `}>
                                    <Text>{item}</Text>
                                </View>

                            </View>
                        ))}
                    </View>


                </View>


                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg mt-4 `}>
                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}] `}>
                        <Text style={tw`text-lg px-4`}>Contactos</Text>
                    </View>



                    {contactos.map((s, index) => {
                        return (
                            <View key={index + 1} style={tw`flex w-[350px] items-center justify-around`}>
                                <View style={tw`flex w-[300px] flex-row  items-start justify-start pt-4  `}>
                                    <Text style={tw`font-bold text-lg text-gray-500`}> Contacto {index + 1}</Text>
                                    <TouchableOpacity style={tw`flex flex-row w-[220px] items-end justify-end`} onPress={() => removeContactos(index)}>
                                        <Image source={require('@/assets/img/Button.png')} />
                                    </TouchableOpacity>

                                </View>
                                <View style={tw`flex w-[350px]  items-center justify-around  `}>
                                    <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Nombre" />

                                </View>
                                <View style={tw`flex w-[350px]  items-center justify-around  `}>
                                    <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Tipo de Contacto" />

                                </View>

                                <View style={tw`flex w-[350px]  items-center justify-around  `}>
                                    <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Correo Electronico" />

                                </View>

                                <View style={tw`flex w-[350px]  items-center justify-around  `}>
                                    <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Telefono" />

                                </View>

                                <View style={tw`flex w-[350px]  items-center justify-around  `}>
                                    <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Extension" />

                                </View>

                                <View style={tw`flex w-[350px]  items-center justify-around  `}>
                                    <TextInput style={tw` w-[320px] px-4 mx-4 `} label="Celular" />

                                </View>

                                <View style={tw`flex w-[350px]  items-center justify-around  `}>
                                    <TextInput style={tw` w-[320px] px-4 mx-4 h-[150px] `} label="Comentarios" />

                                </View>
                            </View>
                        )
                    })}
                    <View style={tw`flex-1 w-[350px] items-center justify-around pt-2 my-2`}>
                        <Button
                            color={colorpallet.orange}

                            text='AGREGAR NUEVO CONTACTO'
                            style={tw`w-[300px] pt-2 uppercase`} onPress={handlenewContactos} />

                    </View>


                </View>












                <View style={tw`flex-1 w-[350px] items-center justify-around pt-2`}>
                    <Button
                        color={colorpallet.green}

                        text='GUARDAR'
                        style={tw`w-[350px] pt-2 uppercase`} onPress={() => { }} />

                </View>










            </ScrollView ></>
    )
}

export default NewExtinguisherSucursal

const styles = StyleSheet.create({})