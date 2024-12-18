import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import { navigates } from '@/RootNavigation'
import Bell from '@/src/Icons/Bell'
import Tabs from '@/src/Components/Tabs/tabs'
import { ScrollView } from 'react-native-gesture-handler'

const Rutas = () => {
    const { toggleDrawers } = useGoBack()



    const visited = () => (
        <ScrollView contentContainerStyle={tw`flex w-full items-center  justify-between`}>
            <View style={tw`flex w-full flex-row items-center justify-around`}>
                <Text style={tw`text-black font-semibold `}>
                    VISITED Content
                </Text>
            </View>
        </ScrollView>
    );

    const nonevisited = () => (
        <ScrollView contentContainerStyle={tw`flex w-full items-center  justify-between`}>
            <View style={tw`flex w-full flex-row items-center justify-around`}>
                <Text style={tw`text-black font-semibold `}>
                    None visited content
                </Text>
            </View>
        </ScrollView>
    );

    return (
        <><LayoutHeader
            text='Ruta'
            leftIcon={<TouchableOpacity onPress={toggleDrawers} style={tw`flex flex-row items-center justify-between pt-4`}>
                <HamburguerMenu color='white' />
            </TouchableOpacity>}

            rightIcon={<TouchableOpacity style={tw`flex items-end justify-end pt-4`} onPress={() => { }}>
                <Image source={require('@/assets/img/help.png')} style={tw`w-[24px] h-[24px]`} />
            </TouchableOpacity>} />
            <Tabs routes={[
                { key: 'first', title: 'SIN VISITAR' },
                { key: 'second', title: 'VISITADAS' },
            ]} firstRoute={nonevisited}  secondRoute={visited} />


        </>
    )
}

export default Rutas

const styles = StyleSheet.create({})