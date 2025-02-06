import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import { tw } from '@/lib'
import { useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store/store'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import { Image } from 'react-native'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import CalendarPicker from '@/src/Components/Calendar/Calendar'
import TextInput from '@/src/Components/TextInput/TextInput'

import { Ph } from '../NewExtinguisher/NewExtinguisher'
import { CustomCheckBoxs as Radiobutton } from '@/src/Components/Checkbox/Checkbox'
import { CustomDropdown as DropDown } from '@/src/Components/DropDown/Dropdown'

const ExtinguisherInspeccion = () => {

    const { handlegoBack } = useGoBack()
    const { extintor, name } = useAppSelector((state: RootState) => state.InspeccionSlice);
    const [ph, setPH] = useState<Ph[]>([])
    const [acceso, setAcceso] = useState<string[]>([
        "Cumple", "No Cumple", "Falta"
    ])
    const [altura, setAltura] = useState<string[]>([
        "Cumple", "No Cumple", "Falta"
    ])

    const [sennalamiento, setSennalamiento] = useState<string[]>([
        "Cumple", "No Cumple", "Falta"
    ])



    const handlePh = () => {
        setPH([...ph, { date: "" }])

    }
    return (
        <><LayoutHeader
            text={`Inspección: ${name}`}
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>} />

            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>




                <View style={tw`flex w-[350px] justify-start  bg-white rounded-lg border-black shadow-lg mt-4  `}>

                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}]`}>
                        <Text style={tw`text-lg font-bold`}>Extintor</Text>

                    </View>



                    <View style={tw`flex w-[350px]  items-center justify-around  pt-4 `}>
                        <CalendarPicker disable formatted={s => {
                            console.log(s)
                        }} text={`${extintor}`} />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around pt-4  `}>
                        <CalendarPicker formatted={s => {
                            console.log(s)
                        }} text={`Fecha de Fabricacion`} />

                    </View>

                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} placeholder='Folio del cliente' scrollEnabled />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} multiline numberOfLines={8} placeholder='Ubicación del cliente' scrollEnabled />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <TextInput style={tw` w-[320px] px-4 mx-4 `} multiline numberOfLines={8} placeholder='Comentarios Adicionales' scrollEnabled />

                    </View>


                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}]`}>
                        <Text style={tw`text-lg font-bold`}>Servicios</Text>

                    </View>

                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <CalendarPicker formatted={s => {
                            console.log(s)
                        }} text='Última recarga' />

                    </View>
                    <View style={tw`flex w-[350px]  items-center justify-around  `}>
                        <CalendarPicker formatted={s => {
                            console.log(s)
                        }} text='Último mantenimiento' />

                    </View>

                    <View style={tw`flex w-[350px] items-center justify-between border-b border-b-[${colorpallet.blue}] pt-4`}>
                        <Text style={tw`text-lg font-bold`}>Pruebas Hidrostáticas</Text>

                    </View>
                    {ph.map((l, index) => {
                        return (
                            <View key={index} style={tw`flex w-[350px]  items-center justify-around  `}>

                                <CalendarPicker formatted={s => {
                                    const updatedPh = [...ph]
                                    updatedPh[index].date = s
                                    setPH(updatedPh)
                                }} text={`Prueba Hidrostatica ${index + 1}`} />

                            </View>

                        )
                    })}
                    <View style={tw`flex w-[350px] items-center justify-center my-2`}>
                        <Button
                            color={colorpallet.orange}

                            text='Agregar'
                            style={tw`w-[150px] pt-8`}
                            onPress={handlePh} />

                    </View>








                </View>
                <View style={tw`flex w-[350px] justify-start  bg-white rounded-lg border-black shadow-lg mt-4  `}>
                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}]`}>
                        <Text style={tw`text-lg font-bold`}>Estado del extintor</Text>

                    </View>

                    <View style={tw`flex w-full items-center justify-around top-4`}>
                        <DropDown

                            correct
                            autoCorrect={false}
                            widthbottom={331}
                            loading={false}
                            value={""}
                            placeholder='Estado'
                            data={[
                                { label: 'Bueno', value: 'Bueno' },
                                { label: 'Malo', value: 'Malo' },
                            ]}



                        />

                    </View>


                    <View style={tw`flex w-[350px]  items-start justify-start   pt-4  px-4`}>
                        <Text style={tw`text-blue-500 font-bold text-lg px-2`}>
                            Acceso


                        </Text>
                        <View style={tw`flex w-full items-start justify-start`} >
                            <Radiobutton title={acceso} />

                        </View>




                    </View>


                    <View style={tw`flex w-[350px]  items-start justify-start   pt-4  px-4`}>
                        <Text style={tw`text-blue-500 font-bold text-lg px-2`}>
                            Altura


                        </Text>
                        <View style={tw`flex w-full items-start justify-start`} >
                            <Radiobutton title={altura} />

                        </View>




                    </View>



                    <View style={tw`flex w-[350px]  items-start justify-start   pt-4  px-4`}>
                        <Text style={tw`text-blue-500 font-bold text-lg px-2`}>
                            Señalamiento:


                        </Text>
                        <View style={tw`flex w-full items-start justify-start`} >
                            <Radiobutton title={sennalamiento} />

                        </View>




                    </View>




                </View>
                <View style={tw`flex-grow w-[350px] justify-start bg-white rounded-lg border-black shadow-lg mt-4`}>
                    <View style={tw`flex w-full items-center justify-between border-b border-b-[${colorpallet.blue}]`}>
                        <Text style={tw`text-lg font-bold`}>Evidencias</Text>
                    </View>

                    <View style={tw`flex w-full items-center justify-around gap-4`}>
                        {["Extintor", "Etiqueta de servicio", "Ubicacion"].map((item, index) => (
                            <View key={index} style={tw`flex flex-row w-full items-center justify-around my-2`}>
                                <TouchableOpacity style={tw`flex items-start justify-start px-2`}>
                                    <Image source={require('@/assets/img/imagen.png')} />
                                </TouchableOpacity>
                                <View style={tw`flex w-[150px] items-start justify-start`}>
                                    <Text>{item}</Text>
                                </View>
                                <Text>Tick</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={tw`flex-1 w-[350px]`}>
                    <Button
                        color={colorpallet.blue}

                        text='Guardar y Añadir a la orden de servicio'
                        style={tw`w-[350px] pt-8 uppercase `} onPress={() => { }} />

                </View>

                <View style={tw`flex-1 w-[350px]`}>
                    <Button
                        color={colorpallet.green}

                        text='Guardar'
                        style={tw`w-[350px] pt-2 `} onPress={() => { }} />

                </View>






            </ScrollView>
        </>
    )
}

export default ExtinguisherInspeccion

const styles = StyleSheet.create({})