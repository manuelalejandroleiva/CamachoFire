import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { ReactNode } from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { tw } from '@/lib'
import { colorpallet } from '@/src/Components/color/color'
import HamburguerMenu from '@/src/Icons/HamburguerMenu'
import Bell from '@/src/Icons/Bell'
import { navigates } from '@/RootNavigation'
import Notificaciones from '@/src/screens/Notificaciones/Notificaciones'
import ArrowBack from '@/src/Icons/ArrowBack'

interface Props {
  text: string,
  children?: ReactNode,
  back?: boolean
}

const LayoutHeader = ({ text, children, back }: Props) => {
  return (
    <View style={tw`flex w-full items-center justify-between`}>
      <View style={tw`flex flex-row w-full bg-[${colorpallet.primary}] h-[100px] items-center justify-between px-4 pt-4`}>
        {!back ? (
          <TouchableOpacity onPress={() => { }} style={tw`flex flex-row items-center justify-between pt-4`}>
            <HamburguerMenu color='white' />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={tw`flex pt-2`} >

            <ArrowBack color='#D9D9D9' />
          </TouchableOpacity>

        )}
        <View style={tw`flex-grow items-start justify-start px-8 pt-3`}>
          <Text style={tw`font-bold text-lg text-white px-2`}>{text && text}</Text>
        </View>
        {!back && (
          <TouchableOpacity style={tw`flex items-end justify-end`} onPress={() => navigates('Notificaciones')}>
            <Bell color='white' />
          </TouchableOpacity>
        )}
      </View>
      {children}
    </View>


  )
}

export default LayoutHeader

const styles = StyleSheet.create({})