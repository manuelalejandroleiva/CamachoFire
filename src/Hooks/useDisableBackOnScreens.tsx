import { useEffect, useCallback } from 'react';
import { BackHandler } from 'react-native';
import { useRoute } from '@react-navigation/native';

const useDisableBackOnScreens = (screens:string[]) => {
  const route = useRoute();

  const handleBackPress = useCallback(() => {
    return screens.includes(route.name as string); // Bloquea el botón en las pantallas indicadas
  }, [route.name, screens]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress
    );

    return () => backHandler.remove();
  }, [handleBackPress]);
};

export default useDisableBackOnScreens;