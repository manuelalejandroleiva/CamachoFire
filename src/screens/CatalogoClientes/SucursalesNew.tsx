import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import Plus from '@/src/Icons/Plus'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import useGoBack from '@/src/Hooks/GoBack'
import { colorpallet } from '@/src/Components/color/color'
import CalendarPicker from '@/src/Components/Calendar/Calendar'
import { ScrollView } from 'react-native-gesture-handler'
import TextInput from '@/src/Components/TextInput/TextInput'
import { CustomDropdown, DropDownItem } from '@/src/Components/DropDown/Dropdown'

const SucursalesNew = () => {
    const { handlegoBack } = useGoBack()
    return (
        <><LayoutHeader
            text='Nueva Sucursal'
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='white' />
            </TouchableOpacity>}
        >

        </LayoutHeader>

            <View style={tw`flex w-full `}>
                <View style={tw`items-center pb-4 bg-[white]`}>
                    <Text style={tw`text-[${colorpallet.blue}] text-2xl font-bold pt-4 text-center`}>
                        Sucursal
                    </Text>
                    <View style={tw`w-[400px] border-b border-gray-400 mt-2`} />
                </View>

                <ScrollView
                    nestedScrollEnabled
                    contentContainerStyle={tw`flex w-full items-center justify-between`} // espacio para que no quede tapado por el botón
                >


                    <View style={tw`flex w-[400px]  items-center justify-around pt-4 bg-[white]  `}>
                        <View style={tw`flex w-full  items-center justify-around pt-4  `}>
                            <CalendarPicker bool formatted={s => {
                            }} text='Razon Social' disable
                                textbottom='GRUPO CAMACHO Y SUCESORES S DE RL DE CV' />


                        </View>


                        <View style={tw`flex w-full  items-center justify-around pt-4  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"Nombre de la sucursal"} numberOfLines={8} scrollEnabled
                            />


                        </View>

                        <View style={tw`flex w-full  items-center justify-around pt-2  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"Calle"} scrollEnabled
                            />


                        </View>

                        <View style={tw`flex w-full items-center justify-around pt-2`}>
                            <View style={tw`flex flex-row justify-between w-[400px]`}>
                                <TextInput
                                    style={tw`w-[190px] px-4`}
                                    label={"Numero exterior"}
                                    scrollEnabled
                                />
                                <TextInput
                                    style={tw`w-[190px] px-4`}
                                    label={"Numero interior"}
                                    scrollEnabled
                                />
                            </View>
                        </View>
                        <View style={tw`flex w-full  items-center justify-around pt-2  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"Colonia"} scrollEnabled
                            />


                        </View>
                        <View style={tw`flex w-full  items-center justify-around pt-2  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"Código postal"} scrollEnabled
                            />


                        </View>

                        <View style={tw`flex w-full  items-center justify-around pt-2  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"Localidad"} scrollEnabled
                            />
                        </View>

                        <View style={tw`flex w-full  items-center justify-around pt-2  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"Ciudad"} scrollEnabled
                            />
                        </View>
                        <View style={tw`flex w-full  items-center justify-around pt-2  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"Estado"} scrollEnabled
                            />
                        </View>
                        <View style={tw`flex w-full  items-center justify-around pt-2  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"País"} scrollEnabled
                            />
                        </View>

                        <View style={tw`flex w-full  items-center justify-around pt-2  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"Teléfono"} scrollEnabled
                            />
                        </View>

                        <View style={tw`flex w-full  items-center justify-around pt-2  `}>
                            <TextInput style={tw` w-[400px] px-4 mx-4 `} label={"Correo electronico"} scrollEnabled
                            />
                        </View>

                    </View>









                </ScrollView>


                <View style={tw`flex w-[350px]  bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2`} >

                    <View style={tw`flex w-full items-center justify-center px-2`}>
                        <CustomDropdown
                            label='Forma de pago'
                            autoCorrect={false}
                            widthbottom={300}
                            loading={false}
                            value={`28-Tarjeta de debito`}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                // setPeopleDropDownOnly({
                                //     label: newVal.label,
                                //     value: newVal.value,
                                // });
                                // fieldcontrol.month.handleInputValue(newVal.label);

                                console.log(newVal)
                            }}
                            data={[
                                { label: '28-Tarjeta de debito', value: '28-Tarjeta de debito' },

                            ]}
                        />


                        <CustomDropdown
                            label='Metodo de pago'
                            autoCorrect={false}
                            widthbottom={300}
                            loading={false}
                            value={`PUE-Pago en una sola exhibición`}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                // setPeopleDropDownOnly({
                                //     label: newVal.label,
                                //     value: newVal.value,
                                // });
                                // fieldcontrol.month.handleInputValue(newVal.label);

                                console.log(newVal)
                            }}
                            data={[
                                { label: 'PUE-Pago en una sola exhibición', value: 'PUE-Pago en una sola exhibición' },

                            ]}
                        />

                    </View>

                </View>



                



            </View>











        </>
    )
}

export default SucursalesNew

const styles = StyleSheet.create({})