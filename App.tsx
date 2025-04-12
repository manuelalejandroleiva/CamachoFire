import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,NativeModule, NativeModules } from 'react-native';

import { Alert, BackHandler } from 'react-native';
import { Provider } from 'react-redux';

import React, { useEffect, useState } from 'react';
import { ToastProvider } from 'react-native-toast-notifications';
import { NavigationContainer, useNavigationState, useRoute } from '@react-navigation/native';


import { navigationRef } from './RootNavigation';
import Routes from './src/routes/Routes';
import NetInfo from '@react-native-community/netinfo';
import { ModalPortal } from 'react-native-modals';
import { RootState, store } from './src/Store/store';
import { useAppSelector } from './src/Store/hooks';
import { openDatabaseSync } from 'expo-sqlite';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import migrations from './drizzle/migrations';
import FloatingButton from './src/Floating/Floating';



export const databasename = 'dblocal'
const expoDB = openDatabaseSync(databasename)
const db = drizzle(expoDB)





export default function App() {
  const { success, error } = useMigrations(db, migrations)
   
  useEffect(() => {
    const disableBackButtonHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true // Desactiva el botón de retroceso
    );

    return () => {
      disableBackButtonHandler.remove();
    };
  }, []);

  const onpressAction=()=>{
    console.log('Hello Motoi')
  }
  
  
  return (
    <Provider store={store}>
      <StatusBar style="auto" />
      <ToastProvider>
        <NavigationContainer ref={navigationRef}>
          <Routes />
          <FloatingButton onPress={onpressAction} />
        </NavigationContainer>
      </ToastProvider>
      
    </Provider>
  );
}

