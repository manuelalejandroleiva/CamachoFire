import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import { CustomDropdown, DropDownItem } from '@/src/Components/DropDown/Dropdown'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { colorpallet } from '@/src/Components/color/color'
import { navigates } from '@/RootNavigation'

const InformationPago = () => {

    const { handlegoBack } = useGoBack()
    return (
        <><LayoutHeader
            text='Información de pago'
            leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
                <ArrowBack color='white' />
            </TouchableOpacity>} />

            <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex  w-full items-center justify-between`}>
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

                <Button
                    color={colorpallet.blue}
                    text='Continuar'
                    style={tw`w-[350px] pt-8 uppercase `}
                    onPress={() => navigates('EvidenciaRecoleccion')} />


            </ScrollView></>




    )
}

export default InformationPago

const styles = StyleSheet.create({})