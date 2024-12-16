import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useMemo } from 'react'


import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { tw } from '@/lib';
import Login from '../screens/Login/Login';
import Inicio from '../screens/Inicio/Inicio';
import Notificaciones from '../screens/Notificaciones/Notificaciones';













const CustomDrawerContent = (props: any) => {


    return (
        <DrawerContentScrollView {...props}>


            <DrawerItemList {...props} />
            {/* <View style={tw`flex items-start justify-start mx-4 mt-4`}>
                <Text style={[tw`font-bold text-[#00ACAC] text-md`]}>Configuración general</Text>
                <Text style={tw` text-sm  pt-4`}>Tema oscuro</Text>


            </View> */}



        </DrawerContentScrollView>
    );
};

const Routes = () => {

    // const Stack = createStackNavigator();

    const Drawer = createDrawerNavigator();
    // const dispatch = useAppDispatch()
    // const data = useAppSelector((state: RootState) => state.RouteSlice);

    // const handleSetRoute = (name: string) => {

    //     if (!data.routes.length) {
    //         dispatch(
    //             setRoute({ routes: [name] }));
    //     } else {
    //         dispatch(
    //             setRoute({ routes: [...data.routes, name] }));
    //     }
    // };

    return (
        <GestureHandlerRootView style={{ flex: 1 }} >
            <Drawer.Navigator initialRouteName="Login" screenOptions={{
                swipeEdgeWidth: 0,
            }} drawerContent={props => <CustomDrawerContent {...props} />} >




                <Drawer.Screen name="Login" component={Login} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' },
                    swipeEnabled: false

                }} />



                <Drawer.Screen name="Inicio" component={Inicio}

                    // listeners={{
                    //     focus: () => handleSetRoute('DFotografias')
                    // }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />


                <Drawer.Screen name="Notificaciones" component={Notificaciones}

                    // listeners={{
                    //     focus: () => handleSetRoute('DFotografias')
                    // }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />






            </Drawer.Navigator>
        </GestureHandlerRootView>



    )
}

export default Routes

const styles = StyleSheet.create({})
