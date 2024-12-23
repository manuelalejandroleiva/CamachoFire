import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import ArrowBack from '@/src/Icons/ArrowBack'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import Subheader from '@/src/Layouts/LoginLayout/LayoutHeader/Subheader'

const MenuAccion = () => {
    const { handlegoBack } = useGoBack()
    return (
        <><LayoutHeader

            leftIcon={<TouchableOpacity style={tw`flex pt-2`} onPress={handlegoBack}>
                <ArrowBack color='#D9D9D9' />
            </TouchableOpacity>}
            rightIcon={<TouchableOpacity style={tw`pt-4`}>
                <Image source={require('@/assets/img/cloud.png')} />
            </TouchableOpacity>} />

            <Subheader
            title='RE22-0001'
            group='Grupo Camacho - Chihuahua'
            total={5}

            /></>
    )
}

export default MenuAccion

const styles = StyleSheet.create({})