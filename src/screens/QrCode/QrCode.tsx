import { StyleSheet, Text, View } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'

import AsyncStorage from '@react-native-async-storage/async-storage';

import TokenService from '@/src/services/token.service'
import { tw } from '@/lib';
import { CameraView, Camera, useCameraPermissions, CameraType } from 'expo-camera';
import { useRoute } from '@react-navigation/native';
import { navigates } from '@/RootNavigation';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { RootState } from '@/src/Store/store';
import { setRouteInternalDigital } from '@/src/Store/IntenalRoute.store';
import { setCamera } from '@/src/Store/Camera.store';

const QrCode = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const cameraref = useRef<CameraView | null>(null);
  const [facing, setFacing] = useState<CameraType>('back')
  const [connect, setConnect] = useState<string>();
  const { route, code, name } = useAppSelector((state: RootState) => state.RouteInternalSlice);
  const { active } = useAppSelector((state: RootState) => state.CameraSlice);
  const dispatch = useAppDispatch()




  const checkPermissions = useCallback(async () => {
    const storedPermission = await AsyncStorage.getItem('cameraPermission');
    if (storedPermission === 'granted') {
      setHasPermission(true);
      return;
    }
    const { status } = await Camera.requestCameraPermissionsAsync();
    const permissionGranted = status === 'granted';
    await AsyncStorage.setItem('cameraPermission', permissionGranted ? 'granted' : 'denied');
    const tokenconnect = await TokenService.getFullToken();
    setConnect(tokenconnect?.token);
    setHasPermission(permissionGranted);
  }, []);

  useEffect(() => {
    checkPermissions();
  }, [checkPermissions]);

  if (hasPermission === null) {
    return <Text>Requesting for camera permission...</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }


  const takePictures = async () => {

    if (cameraref.current) {
      try {
        const datas = await cameraref.current.takePictureAsync();
        //This is the new data of taking pictures
        const newImagePath = datas?.uri;



        // Update the state with the new image path
        // dispatch(setPicture({
        //   path: [...dataPicture.path, newImagePath],
        //   amount: dataPicture.path.length + 1
        // }));

        // // Optionally update local state if needed
        // setImageArray(prevImageArray => [...prevImageArray, newImagePath]);

        // navigates('DFotografias', { name: 'Testing' });
      } catch (error) {

        console.log(error)
      }
    }
  }

  const handleBarCodeScanned = ({ type, data }: { type: string, data: string }) => {

    if (active) {
      dispatch(setRouteInternalDigital({
        // Cambia 'cliente' por el nombre real del cliente
        route: route,
        name: name,
        //@ts-ignore
        code: [...code, { name: name, code: data }]
      }));
      dispatch(setCamera({ active: false }))

    }
    // You can handle the QR scan result here


    route && data && navigates(route, {
      start: false
    })



  };

  return (

    <CameraView
      ref={cameraref}
      style={tw`flex w-full h-full bg-black`}
      onBarcodeScanned={handleBarCodeScanned}
      facing={facing}


      barcodeScannerSettings={{
        barcodeTypes: ["qr"],

      }}
    />
  );
};

export default QrCode;

const styles = StyleSheet.create({});
