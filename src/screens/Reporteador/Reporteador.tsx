import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import Tabs from '@/src/Components/Tabs/tabs'  // Ensure this is correctly implemented
import { tw } from '@/lib'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import { colorpallet } from '@/src/Components/color/color'
import { CustomDropdown as Dropdown, DropDownItem } from '@/src/Components/DropDown/Dropdown'
import { useFieldControl } from '@/lib/Forms'
import { LineChart } from 'react-native-gifted-charts'

const Reporteador = () => {

    const { toggleDrawers } = useGoBack()
    const [peopleDropdownonly, setPeopleDropDownOnly] = useState<DropDownItem>()
    const [yearDropdownonly, setyearDropDownOnly] = useState<DropDownItem>()
    const fieldcontrol = {
        month: useFieldControl<string>("", []),
        year: useFieldControl<string>("", [])
    }

    const data = [
        { value: 150, label: '01-2023' },
        { value: 280, label: '02-2023' },
        { value: 240, label: '03-2023' },
        { value: 60, label: '04-2023' },
        { value: 360, label: '05-2023' },
        { value: 200, label: '06-2023' },
        { value: 190, label: '07-2023' },
        { value: 240, label: '08-2023' },
        { value: 470, label: '09-2023' },
        { value: 440, label: '10-2023' },
        { value: 450, label: '11-2023' },
        { value: 100, label: '12-2023' },
    ];

    const percentage=[
        { value: 91, label: '01-2023' },
        { value: 80, label: '02-2023' },
        { value: 97, label: '03-2023' },
        { value: 95, label: '04-2023' },
        { value: 87, label: '05-2023' },
        { value: 65, label: '06-2023' },
        { value: 77, label: '07-2023' },
        { value: 100, label: '08-2023' },
        { value: 100, label: '09-2023' },
        { value: 97, label: '10-2023' },
        { value: 55, label: '11-2023' },
        { value: 85, label: '12-2023' },


    ]

    // Define components directly rather than functions
    const productividad = () => (
        <ScrollView contentContainerStyle={tw`flex-grow w-full bg-[${colorpallet.secondary}] items-center justify-between`}>
            <View style={tw`flex w-[350px] bg-white rounded-lg items-center justify-between`}>
                {/* Órdenes de Servicio Section */}
                <View style={tw`flex w-[280px] h-[32px] items-center justify-center border-t-0 border-r-0 border-l-0 border-b border-b-gray-600 my-2`}>
                    <Text style={tw`text-blue-600 text-lg font-bold`}>Órdenes de Servicio</Text>
                </View>

                {/* Dropdowns */}
                <View style={tw`flex flex-row w-full items-start justify-start`}>
                    <View style={tw`flex w-1/2 items-center justify-center px-2`}>
                        <Dropdown
                            label='Meses'
                            autoCorrect={false}
                            widthbottom={141}
                            loading={false}
                            value={fieldcontrol.month.value}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                setPeopleDropDownOnly({
                                    label: newVal.label,
                                    value: newVal.value,
                                });
                                fieldcontrol.month.handleInputValue(newVal.label);
                            }}
                            data={[
                                { label: 'Enero', value: 'Enero' },
                                { label: 'Febrero', value: 'Febrero' },
                            ]}
                        />
                    </View>
                    <View style={tw`flex w-1/2 items-center justify-center px-2`}>
                        <Dropdown
                            label='Año'
                            autoCorrect={false}
                            widthbottom={141}
                            loading={false}
                            value={fieldcontrol.year.value}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                setyearDropDownOnly({
                                    label: newVal.label,
                                    value: newVal.value,
                                });
                                fieldcontrol.year.handleInputValue(newVal.label);
                            }}
                            data={[
                                { label: '2024', value: '2024' },
                                { label: '2023', value: '2023' },
                                { label: '2022', value: '2022' },
                            ]}
                        />
                    </View>
                </View>

                {/* Other content */}
                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Órdenes creadas:</Text>
                    <View style={tw`flex w-[135px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>15</Text>
                    </View>
                </View>

                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Extintores recolectados:</Text>
                    <View style={tw`flex w-[78px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>68</Text>
                    </View>
                </View>

                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Extintores entregados:</Text>
                    <View style={tw`flex w-[90px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>83</Text>
                    </View>
                </View>

                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-600 font-bold text-lg`}>Total de extintores:</Text>
                    <View style={tw`flex w-[120px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>151</Text>
                    </View>
                </View>
            </View>

            {/* Center "Extintores Procesados" in the middle of the screen */}
            <View style={tw`flex justify-between items-center w-[350px]  bg-white my-4 `}>
                <View style={tw`flex w-[280px] items-center justify-center`}>
                    <Text style={tw`text-blue-600 text-lg font-bold`}>Extintores Procesados</Text>
                </View>
                <LineChart data={data} xAxisLabelTextStyle={tw`text-gray-400`}
                    yAxisTextStyle={tw`text-gray-400`}
                    spacing={27}
                    hideDataPoints
                    lineGradient
                    adjustToWidth
                    
                    isAnimated
                    color='orange'
                    dataPointsColor1='orange'
                    hideRules />


            </View>
            <View style={tw`flex w-[350px] bg-white rounded-lg items-center justify-between my-4`}>
                {/* Órdenes de Servicio Section */}
                <View style={tw`flex w-[280px] h-[32px] items-center justify-center border-t-0 border-r-0 border-l-0 border-b border-b-gray-600 my-2`}>
                    <Text style={tw`text-blue-600 text-lg font-bold`}>Inspecciones</Text>
                </View>

                {/* Dropdowns */}
                <View style={tw`flex flex-row w-full items-start justify-start`}>
                    <View style={tw`flex w-1/2 items-center justify-center px-2`}>
                        <Dropdown
                            label='Meses'
                            autoCorrect={false}
                            widthbottom={141}
                            loading={false}
                            value={fieldcontrol.month.value}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                setPeopleDropDownOnly({
                                    label: newVal.label,
                                    value: newVal.value,
                                });
                                fieldcontrol.month.handleInputValue(newVal.label);
                            }}
                            data={[
                                { label: 'Enero', value: 'Enero' },
                                { label: 'Febrero', value: 'Febrero' },
                            ]}
                        />
                    </View>
                    <View style={tw`flex w-1/2 items-center justify-center px-2`}>
                        <Dropdown
                            label='Año'
                            autoCorrect={false}
                            widthbottom={141}
                            loading={false}
                            value={fieldcontrol.year.value}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                setyearDropDownOnly({
                                    label: newVal.label,
                                    value: newVal.value,
                                });
                                fieldcontrol.year.handleInputValue(newVal.label);
                            }}
                            data={[
                                { label: '2024', value: '2024' },
                                { label: '2023', value: '2023' },
                                { label: '2022', value: '2022' },
                            ]}
                        />
                    </View>
                </View>

                {/* Other content */}
                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Inspecciones creadas:</Text>
                    <View style={tw`flex w-[135px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>15</Text>
                    </View>
                </View>

                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Extintores inspeccionados:</Text>
                    <View style={tw`flex w-[100px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>68</Text>
                    </View>
                </View>

               
            </View>


            <View style={tw`flex justify-between items-center w-[350px]  bg-white my-4 `}>
                <View style={tw`flex w-[280px] items-center justify-center`}>
                    <Text style={tw`text-blue-600 text-lg font-bold`}>Extintores Inspeccionados</Text>
                </View>
                <LineChart data={data} xAxisLabelTextStyle={tw`text-gray-400`}
                    yAxisTextStyle={tw`text-gray-400`}
                    spacing={27}
                    hideDataPoints
                    lineGradient
                    adjustToWidth
                    
                    isAnimated
                    color='orange'
                    dataPointsColor1='orange'
                    hideRules />


            </View>

        </ScrollView>

    );






    const calidad = () => (
        <ScrollView nestedScrollEnabled contentContainerStyle={tw`flex-grow w-full bg-[${colorpallet.secondary}] items-center justify-between`}>
            <View style={tw`flex w-[350px] bg-white rounded-lg items-center justify-between`}>
                {/* Órdenes de Servicio Section */}
                <View style={tw`flex w-[280px] h-[32px] items-center justify-center border-t-0 border-r-0 border-l-0 border-b border-b-gray-600 my-2`}>
                    <Text style={tw`text-blue-600 text-lg font-bold`}>Presentación</Text>
                </View>

                {/* Dropdowns */}
                <View style={tw`flex flex-row w-full items-start justify-start`}>
                    <View style={tw`flex w-1/2 items-center justify-center px-2`}>
                        <Dropdown
                            label='Meses'
                            autoCorrect={false}
                            widthbottom={141}
                            loading={false}
                            value={fieldcontrol.month.value}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                setPeopleDropDownOnly({
                                    label: newVal.label,
                                    value: newVal.value,
                                });
                                fieldcontrol.month.handleInputValue(newVal.label);
                            }}
                            data={[
                                { label: 'Enero', value: 'Enero' },
                                { label: 'Febrero', value: 'Febrero' },
                            ]}
                        />
                    </View>
                    <View style={tw`flex w-1/2 items-center justify-center px-2`}>
                        <Dropdown
                            label='Año'
                            autoCorrect={false}
                            widthbottom={141}
                            loading={false}
                            value={fieldcontrol.year.value}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                setyearDropDownOnly({
                                    label: newVal.label,
                                    value: newVal.value,
                                });
                                fieldcontrol.year.handleInputValue(newVal.label);
                            }}
                            data={[
                                { label: '2024', value: '2024' },
                                { label: '2023', value: '2023' },
                                { label: '2022', value: '2022' },
                            ]}
                        />
                    </View>
                </View>

                {/* Other content */}
                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Extintores entregados:</Text>
                    <View style={tw`flex w-[135px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>83</Text>
                    </View>
                </View>

                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Extintores aprobados:</Text>
                    <View style={tw`flex w-[140px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>75</Text>
                    </View>
                </View>

                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>% de aprobación:</Text>
                    <View style={tw`flex w-[180px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>90.3%</Text>
                    </View>
                </View>

               
            </View>
            <View style={tw`flex justify-between items-center w-[350px]  bg-white my-4 `}>
                <View style={tw`flex w-[280px] items-center justify-center`}>
                    <Text style={tw`text-blue-600 text-lg font-bold`}>Porcentaje de Aprobación</Text>
                </View>
                <LineChart data={percentage} xAxisLabelTextStyle={tw`text-gray-400`}
                    yAxisTextStyle={tw`text-gray-400`}
                    spacing={27}
                    hideDataPoints
                    lineGradient
                    adjustToWidth
                    
                    isAnimated
                    color='orange'
                    dataPointsColor1='orange'
                    hideRules />


            </View>


            <View style={tw`flex w-[350px] bg-white rounded-lg items-center justify-between my-4`}>
                {/* Órdenes de Servicio Section */}
                <View style={tw`flex w-[280px] h-[32px] items-center justify-center border-t-0 border-r-0 border-l-0 border-b border-b-gray-600 my-2`}>
                    <Text style={tw`text-blue-600 text-lg font-bold`}>Tiempo</Text>
                </View>

                {/* Dropdowns */}
                <View style={tw`flex flex-row w-full items-start justify-start`}>
                    <View style={tw`flex w-1/2 items-center justify-center px-2`}>
                        <Dropdown
                            label='Meses'
                            autoCorrect={false}
                            widthbottom={141}
                            loading={false}
                            value={fieldcontrol.month.value}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                setPeopleDropDownOnly({
                                    label: newVal.label,
                                    value: newVal.value,
                                });
                                fieldcontrol.month.handleInputValue(newVal.label);
                            }}
                            data={[
                                { label: 'Enero', value: 'Enero' },
                                { label: 'Febrero', value: 'Febrero' },
                            ]}
                        />
                    </View>
                    <View style={tw`flex w-1/2 items-center justify-center px-2`}>
                        <Dropdown
                            label='Año'
                            autoCorrect={false}
                            widthbottom={141}
                            loading={false}
                            value={fieldcontrol.year.value}
                            style={tw`border border-2`}
                            onSelect={(newVal: DropDownItem) => {
                                setyearDropDownOnly({
                                    label: newVal.label,
                                    value: newVal.value,
                                });
                                fieldcontrol.year.handleInputValue(newVal.label);
                            }}
                            data={[
                                { label: '2024', value: '2024' },
                                { label: '2023', value: '2023' },
                                { label: '2022', value: '2022' },
                            ]}
                        />
                    </View>
                </View>

                {/* Other content */}
                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Extintores recolectados:</Text>
                    <View style={tw`flex w-[115px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>68</Text>
                    </View>
                </View>

                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Recolectados a tiempo:</Text>
                    <View style={tw`flex w-[120px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>68</Text>
                    </View>
                </View>
                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>% recolectados a tiempo:</Text>
                    <View style={tw`flex w-[110px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>100</Text>
                    </View>
                </View>
                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Extintores entregados</Text>
                    <View style={tw`flex w-[135px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>83</Text>
                    </View>
                </View>
                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>Entregados a tiempo:</Text>
                    <View style={tw`flex w-[140px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>80</Text>
                    </View>
                </View>
                <View style={tw`flex w-full flex-row items-start justify-start px-4`}>
                    <Text style={tw`text-gray-400 font-bold text-lg`}>% entregados a tiempo:</Text>
                    <View style={tw`flex w-[120px] items-end justify-end pt-2`}>
                        <Text style={tw`text-black font-bold`}>96.3</Text>
                    </View>
                </View>

               
            </View>
            <View style={tw`flex justify-between items-center w-[350px]  bg-white my-4 `}>
                <View style={tw`flex w-[280px] items-center justify-center`}>
                    <Text style={tw`text-blue-600 text-lg font-bold`}>Porcentaje de Recolecciones a Tiempo</Text>
                </View>
                <LineChart data={percentage} xAxisLabelTextStyle={tw`text-gray-400`}
                    yAxisTextStyle={tw`text-gray-400`}
                    spacing={27}
                    hideDataPoints
                    lineGradient
                    adjustToWidth
                    
                    isAnimated
                    color='orange'
                    dataPointsColor1='orange'
                    hideRules />


            </View>
            <View style={tw`flex justify-between items-center w-[350px]  bg-white my-4 `}>
                <View style={tw`flex w-[280px] items-center justify-center`}>
                    <Text style={tw`text-blue-600 text-lg font-bold`}>  Porcentaje de Entregas a Tiempo</Text>
                </View>
                <LineChart data={percentage} xAxisLabelTextStyle={tw`text-gray-400`}
                    yAxisTextStyle={tw`text-gray-400`}
                    spacing={27}
                    hideDataPoints
                    lineGradient
                    adjustToWidth
                    
                    isAnimated
                    color='orange'
                    dataPointsColor1='orange'
                    hideRules />


            </View>

        </ScrollView>
    );


    return (
        <>
            <LayoutHeader
                text='Reporteador'
                leftIcon={
                    <TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                        <HamburguerMenu color='white' />
                    </TouchableOpacity>
                }
            />
            <Tabs
                routes={[
                    { key: 'first', title: 'PRODUCTIVIDAD' },
                    { key: 'second', title: 'CALIDAD' },
                ]}
                firstRoute={productividad}
                secondRoute={calidad}
            />
        </>
    )
}

export default Reporteador

const styles = StyleSheet.create({})
