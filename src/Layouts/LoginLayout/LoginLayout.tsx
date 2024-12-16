import { Image, StyleSheet, Text, View } from 'react-native'
import React, { ReactNode } from 'react'
import { tw } from '@/lib'

interface Props {
  children: ReactNode
}

const LoginLayout = ({ children }: Props) => {
  return (
    <View style={[tw`flex-grow-1 items-center justify-between`, { zIndex: 0, position: 'relative' }]}>
    <View style={[tw`absolute flex w-full items-start justify-end px-16`]}>
      <Image source={require('@/assets/img/fire.png')} style={tw`w-[392px] h-[500px]`} />
    </View>
  
    <View style={[tw`absolute bottom-0 w-full items-end justify-end`]}>
      <Image source={require('@/assets/img/fire2.png')} style={[tw`w-[698px] h-[437px]`, { marginBottom: 10 }]} />
    </View>
  
    <View style={[tw`flex w-full items-center justify-between`, { zIndex: 1 }]}>
      {children}
    </View>
  </View>
  

  )
}

export default LoginLayout

const styles = StyleSheet.create({})