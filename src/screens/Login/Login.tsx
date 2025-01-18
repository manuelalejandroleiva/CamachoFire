// Login.tsx
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import React, { useState } from 'react';
import LoginLayout from '@/src/Layouts/LoginLayout/LoginLayout';
import { tw } from '@/lib';
import { CustomButton as Button } from '@/src/Components/Button/Button'
import { colorpallet } from '@/src/Components/color/color';
import TextInput from '@/src/Components/TextInput/TextInput';
import AccountCircle from '@/src/Icons/AccountCircle';
import { Icon } from 'react-native-elements';
import { useFieldControl } from '@/lib/Forms';
import { navigates } from '@/RootNavigation';
import { useAuth } from '@/src/Hooks/useAuth';
import { Authpayload } from '@/src/Interfaces/AuthInterfaces';
import AuthService from '@/src/services/Auth.service'
import TokenService from '@/src/services/token.service'
import { ScrollView } from 'react-native-gesture-handler';



const Login = ({navigation}:any) => {

  const [isSecureEntry, setIsSecureEntry] = useState(true);
  const userData = {
    email: useFieldControl<string>("", []),
    password: useFieldControl<string>("", []),
    error: useFieldControl<boolean>(false, [])
  };

  const {handleAuth}= useAuth()

  const handleLogin = async () => {
    await handleAuth(userData.email.value,userData.password.value)

  }

  return (
    <LoginLayout>
      <ScrollView
        contentContainerStyle={[tw`flex w-full items-center justify-center rounded-xl pt-4`, { zIndex: 10 }]}
      
      >
        <View style={[tw`flex-grow-1 w-full items-center justify-center mt-16`]}>
          <Image source={require('@/assets/img/logo.png')} style={tw`w-[300px] h-[300px]`} />
        </View>


        <View style={[tw`flex w-[350px] items-center justify-around mb-2`, { zIndex: 14 }]}>
          <TextInput
            type='user'
            rightIcon={<AccountCircle color='#1A5E9C' />}
            style={[tw`rounded border-2 w-[350px]`, { borderBottomWidth: 1, borderBottomColor: colorpallet.primary }]}
            placeholder="Usuario"
            placeholderTextColor={colorpallet.primary}
            value={userData.email.value}
            onChangeText={(s) => userData.email.handleInputValue(s)}
          />
          <TextInput

            placeholder=' Contraseña'
            placeholderTextColor={colorpallet.primary}
            rightIcon={
              <TouchableOpacity>
                <Icon
                  name={isSecureEntry ? "lock" : "eye"}
                  size={20}
                  type="font-awesome"
                  color={colorpallet.primary}
                  onPress={() => setIsSecureEntry((prev) => !prev)}
                />
              </TouchableOpacity>
            }
            style={tw`w-[350px]`}
            secureTextEntry={isSecureEntry}
            value={userData.password.value}
            onChangeText={(s) => userData.password.handleInputValue(s)}
          />

          



        </View>
        <Button
            color={colorpallet.primary}
            
            text='Iniciar sesión'
            style={[tw`w-[350px] h-[50px] `, { borderRadius: 0 }]}
            onPress={() => {
              
              handleLogin()

            }}
          />



      </ScrollView>


    </LoginLayout>

  );
};

export default Login;
