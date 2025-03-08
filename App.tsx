import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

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






export default function App() {
   
  useEffect(() => {
    const disableBackButtonHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true // Desactiva el botón de retroceso
    );

    return () => {
      disableBackButtonHandler.remove();
    };
  }, []);
  
  
  return (
    <Provider store={store}>
      <StatusBar style="auto" />
      <ToastProvider>
        <NavigationContainer ref={navigationRef}>
          <Routes />
        </NavigationContainer>
      </ToastProvider>
      
    </Provider>
  );
}

