import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'

const Notificaciones = () => {
    return (
        <LayoutHeader text='Notificaciones' leftIcon={
            <TouchableOpacity style={tw`flex pt-2`} >

                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>
        }>


            <View style={tw`flex w-full items-center justify-between`}>
                <Text style={tw`font-bold text-black text-lg`}>Direct Access</Text>

            </View>


        </LayoutHeader>
    )
}

export default Notificaciones

const styles = StyleSheet.create({})
