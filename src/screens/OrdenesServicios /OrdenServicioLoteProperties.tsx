import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LayoutHeader from '@/src/Layouts/LoginLayout/LayoutHeader/LayoutHeader'
import { tw } from '@/lib'
import ArrowBack from '@/src/Icons/ArrowBack'
import useGoBack from '@/src/Hooks/GoBack'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store/store'
import { ScrollView } from 'react-native-gesture-handler'
import { Image } from 'react-native'
import { colorpallet } from '@/src/Components/color/color'
import { CustomDropdown as DropDown } from '@/src/Components/DropDown/Dropdown'
import TextInput from '@/src/Components/TextInput/TextInput'
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { CustomCheckBoxs as Checkboxcomponent } from '@/src/Components/Checkbox/Checkbox'
import { CheckBox } from 'react-native-elements'
import { setRouteInternalDigital } from '@/src/Store/IntenalRoute.store'
import { setCamera } from '@/src/Store/Camera.store'
import { navigates } from '@/RootNavigation'

const OrdenServicioLoteProperties = () => {
  const { handlegoBack } = useGoBack()

  const [acceso, setAcceso] = useState<boolean>(false)
  const dispatch = useAppDispatch()
  const { extintor, name } = useAppSelector((state: RootState) => state.InspeccionSlice);
  const { code } = useAppSelector((state: RootState) => state.RouteInternalSlice);
  return (
    <><LayoutHeader
      text={`${name}`}
      leftIcon={<TouchableOpacity style={tw`flex pt-2`} onPress={handlegoBack}>
        <ArrowBack color='#D9D9D9' />
      </TouchableOpacity>} />
      <ScrollView contentContainerStyle={tw`flex w-full  items-center justify-start`}>
        <View style={tw`flex-grow w-[340px]   bg-white  rounded items-center justify-start my-4`}>
          <View style={tw`flex w-full flex-row flex-wrap pt-4 px-4  `}>
            <Text style={[{}, { fontSize: 16, fontWeight: 400 }]} >Escanear extintor :</Text>
            <Text style={[tw`font-bold  text-black`, { fontSize: 16, fontWeight: 800 }]} >{extintor}</Text>
            <View style={tw`flex w-[351px] flex-row  items-center  justify-evenly right-4`}>
              <View style={tw`flex w-[260px]  items-center justify-around pt-4`}>
                <DropDown
                  correct
                  autoCorrect={false}
                  widthbottom={230}
                  loading={false}
                  value={""}
                  placeholder='Servicios'
                  data={[
                    { label: 'Bueno', value: 'Bueno' },
                    { label: 'Malo', value: 'Malo' },
                  ]}

                />

              </View>
              <TouchableOpacity style={tw`flex w-[45px] h-[45px] bg-[${colorpallet.orange}] text-white items-center justify-center bottom-3 mr-4`}>
                <Text style={tw`text-white font-bold text-xl`}>+</Text></TouchableOpacity>



            </View>
            <View style={tw`flex w-[351px] flex-row  items-center  justify-start px-2`}>
              <TouchableOpacity style={tw`flex w-[45px] h-[45px] bg-[${colorpallet.red}] text-white items-center justify-center bottom-3 mr-4`}>
                <Text style={tw`text-white font-bold text-xl`}>X</Text>
              </TouchableOpacity>
              <View style={tw`flex w-[165px] items-start justify-start bottom-4 `}>
                <Text style={tw`flex font-bold px-4 text-lg`}> Mantenimiento</Text>
              </View>

              <View style={tw`flex  items-end justify-end bottom-4 `}>
                <Text style={tw`flex font-bold px-4 text-lg`}> $227.00</Text>
              </View>


            </View>
            <View style={tw`flex w-[351px] flex-row  items-center  justify-evenly right-4`}>
              <View style={tw`flex w-[260px]  items-center justify-around pt-4`}>
                <DropDown
                  correct
                  autoCorrect={false}
                  widthbottom={240}
                  loading={false}
                  value={""}
                  placeholder='Refacciones'
                  data={[
                    { label: 'Bueno', value: 'Bueno' },
                    { label: 'Malo', value: 'Malo' },
                  ]}

                />

              </View>
              <TouchableOpacity style={tw`flex w-[45px] h-[45px] bg-[${colorpallet.orange}] text-white items-center justify-center bottom-3 mr-4`}>
                <Text style={tw`text-white font-bold text-xl`}>+</Text></TouchableOpacity>



            </View>

            <View style={tw`flex w-[351px] flex-row  items-center  justify-start px-2`}>
              <TouchableOpacity style={tw`flex w-[45px] h-[45px] bg-[${colorpallet.red}] text-white items-center justify-center bottom-3 mr-4`}>
                <Text style={tw`text-white font-bold text-xl`}>X</Text>
              </TouchableOpacity>
              <View style={tw`flex w-[180px] items-start justify-start bottom-4 `}>
                <Text style={tw`flex font-bold px-4 text-lg`}> Juegos de empaques</Text>
              </View>

              <View style={tw`flex  items-end justify-end bottom-4 `}>
                <Text style={tw`flex font-bold px-4 text-lg`}> $9.51</Text>
              </View>


            </View>


            <View style={tw`flex flex-row w-full items-end justify-end`}>
              <Text style={tw`text-[${colorpallet.gray}] text-xl`}>Precio total : </Text>
              <Text style={tw`text-black text-xl font-bold`}>$448.01</Text>

            </View>
            <View style={tw`flex w-full flex-row items-center justify-around`}>
              <Text style={tw`font-bold text-lg `}>¿Se deja extintor de préstamo?</Text>
              <CheckBox onPress={() => setAcceso(!acceso)} checked={acceso} size={30} />
            </View>


            <View style={tw`flex w-[340px] items-center border-b border-[${colorpallet.blue}] justify-between`}>
            </View>
            <View style={tw`flex flex-row  w-[240px] items-center justify-evenly  border-b-1`}>
              <TextInput style={tw`bg-${colorpallet.secondary} w-[235px] px-4 mx-4 `} label='Extintor de préstamo'
              
              value={code && code.length > 0 ? [...code].reverse().find(s=>s.name==="EPNE")?.code as string : ''}/>
              <TouchableOpacity style={tw`flex w-[45px] h-[45px] bg-white rounded-lg border items-center justify-center mt-3 mx-2 `}
                onPress={() => {
                  dispatch(setCamera({ active: true }))
                  // dispatch(setDynamicCode({ name: "Cliente", route: 'ExtintoresCliente'}));
                  dispatch(setRouteInternalDigital({ route: 'OrdenServicioProperties', name: 'EPNE' }

                  ))
                  
                  navigates('Qrcode');
                }}>
                <Image source={require('@/assets/img/qr_code_scanner.png')} />

              </TouchableOpacity>
            </View>

            <View style={tw`flex flex-row  w-[240px] items-center justify-evenly  border-b-1`}>
              <TextInput label="Ubicación del cliente" style={tw`bg-${colorpallet.secondary} w-[300px] px-4 mx-4 h-[40] `} />

            </View>






          </View>



        </View>
        <View style={tw`flex-grow w-[340px]   bg-white  rounded items-center justify-start my-4`}>
          <View style={tw`flex w-[340px] items-center border-b border-[${colorpallet.blue}] justify-between`}>
            <Text style={tw`flex text-center text-lg text-[${colorpallet.blue}]`}>
              Detalles de la Orden

            </Text>


            <View style={tw`flex w-full items-center justify-around `}>
              {["Extintor en recolección"].map((item, index) => (
                <View key={index} style={tw`flex flex-row w-full items-center justify-around my-2`}>
                  <TouchableOpacity style={tw`flex items-start justify-start px-2`}>
                    <Image source={require('@/assets/img/imagen.png')} />
                  </TouchableOpacity>
                  <View style={tw`flex w-[150px] items-start justify-start`}>
                    <Text>{item}</Text>
                  </View>
                  <TouchableOpacity >
                    <Image source={require('@/assets/img/check.png')} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>


          </View>
        </View>


        <View style={tw`flex w-[350px] items-center justify-center my-2`}>
          <Button
            text='Eliminar de la orden de servicio'
            color={colorpallet.red}
            style={tw`w-[350px] `}
            onPress={() => { }} />
          <Button
            color={colorpallet.green}
            text='Guardar'
            style={tw`w-[350px] pt-4 `}
            onPress={() => { }} />


        </View>



      </ScrollView></>
  )
}

export default OrdenServicioLoteProperties

const styles = StyleSheet.create({})