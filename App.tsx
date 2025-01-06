import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { Alert, BackHandler } from 'react-native';
import { Provider } from 'react-redux';

import React, { useEffect, useState } from 'react';
import { ToastProvider } from 'react-native-toast-notifications';
import { NavigationContainer } from '@react-navigation/native';


import { modalPorta, navigationRef } from './RootNavigation';
import Routes from './src/routes/Routes';
import NetInfo from '@react-native-community/netinfo';
import  ModalPortal  from 'react-native-modals';
import { store } from './src/Store/store';

export default function App() {
  return (
    <Provider store={store}>
      <StatusBar style="auto" />
      <ToastProvider>
        <NavigationContainer ref={navigationRef}>
          <Routes />
         
        </NavigationContainer>
      </ToastProvider>
      
      <React.Fragment>
    


      </React.Fragment>

      
      
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
