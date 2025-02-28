import { StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, useWindowDimensions, View } from 'react-native'
import React, { useRef, useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import Signature, { SignatureViewRef } from 'react-native-signature-canvas';
import ArrowBack from '@/src/Icons/ArrowBack'
import { tw } from '@/lib'
import useGoBack from '@/src/Hooks/GoBack'
import { ScrollView } from 'react-native-gesture-handler'
import TextInput from '@/src/Components/TextInput/TextInput'
import { colorpallet } from '@/src/Components/color/color'
import { CustomButton as Button } from '@/src/Components/Button/Button';
import { DoubleArrow } from '@/src/Icons/DoubleArrow';
import { useAuth } from '@/src/Hooks/useAuth';


const SignatureRecoleccion = () => {
  const { handlegoBack } = useGoBack()
  const {showToast }= useAuth()
  const firstsignaturered = useRef<SignatureViewRef>(null);
  const secondsignaturered = useRef<SignatureViewRef>(null);
  const { height } = useWindowDimensions();
  const [dynamicHeight, setDinamicHeight] = useState<number>(height * 0.3);
  const [isSigning, setIsSigning] = useState(false);



  const handleOK = async (base64Signature?: string) => {
    setIsSigning(true)

  }

  const deleteFirstSignature=()=>{
     firstsignaturered.current?.clearSignature()
  }


  const deleteSecondSignature=()=>{
    secondsignaturered.current?.clearSignature()
  }
  return (
    <><LayoutHeader
      text='Firmar recolección de OS'
      leftIcon={<TouchableOpacity onPress={handlegoBack} style={tw`flex flex-row items-center justify-between pt-4`}>
        <ArrowBack color='white' />
      </TouchableOpacity>} /><View
      style={tw`flex w-full items-center justify-between`}
      // Deshabilitar el scroll cuando el usuario está firmando
    >
      <View style={tw`flex w-[350px] bg-white rounded-lg border-black shadow-lg my-2 gap-4 px-2 mt-4`}>
        <View style={tw`flex w-[340px] items-start border-b border-gray-300 justify-start`}>
          <Text style={tw`flex text-center text-lg text-gray-400`}>
            Firma del cliente:
          </Text>

          <TextInput
            type="email"
            label="Nombre del cliente"
            style={[tw`rounded border-2 w-[320px] px-4`, { borderBottomWidth: 1, borderBottomColor: colorpallet.primary }]}
            placeholderTextColor={colorpallet.primary}
          />
        </View>

        
          <View
            style={[tw`flex-grow h-[180px] max-h-[${Math.round(dynamicHeight)}px] bg-white rounded-lg shadow-lg items-start justify-start mt-4 px-2`, { zIndex: 1 }]}
          >
            <Signature
              ref={firstsignaturered}
              onOK={(s) => handleOK(s)}
              onEmpty={() => { 
                showToast( `La firma del cliente debe de insertarse`,'danger'

              ) }}
              descriptionText="Firme dentro del cuadro"
              webStyle={`.m-signature-pad--footer {display: none; }`}
              imageType="image/png"
              style={[tw`flex h-[10px]`,{ zIndex: 10 }]}
            />
          </View>
       

        <TouchableOpacity style={tw`flex w-full items-center justify-center`} onPress={deleteFirstSignature}>
          <Text style={tw`text-red-600 uppercase text-lg`}>Borrar</Text>
        </TouchableOpacity>

        <Text style={tw`text-lg text-gray-400 px-4`}>
          Firma del auxiliar de servicio:
        </Text>

       
          <View
            style={[tw`flex-grow h-[150px] max-h-[${Math.round(dynamicHeight)}px] bg-white rounded-lg shadow-lg items-start justify-start mt-4 px-2`, { zIndex: 1 }]}
          >
            <Signature
              ref={secondsignaturered}
              onOK={(s) => {}}
              onEmpty={() => { 
                showToast('La firma del auxiliar de servicio debe de insertarse','danger')
               }}
              descriptionText="Firme dentro del cuadro"
              webStyle={`.m-signature-pad--footer {display: none; }`}
              imageType="image/png"
              style={{ zIndex: 10 }}
            />
          </View>
       

        <TouchableOpacity style={tw`flex w-full items-center justify-center`} onPress={deleteSecondSignature}>
          <Text style={tw`text-red-600 uppercase text-lg`}>Borrar</Text>
        </TouchableOpacity>

        <Button
          color={colorpallet.green}
          text="Abrir orden de servicio"
          style={tw`w-[330px]  uppercase bottom-2`}
          onPress={() => {}}
        />
      </View>
    </View></>
  )
}

export default SignatureRecoleccion

const styles = StyleSheet.create({})