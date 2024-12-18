import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useMemo } from 'react'


import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { tw } from '@/lib';
import Login from '../screens/Login/Login';
import Inicio from '../screens/Inicio/Inicio';
import Notificaciones from '../screens/Notificaciones/Notificaciones';
import { useAppDispatch, useAppSelector } from '../Store/hooks';
import { RootState } from '../Store/store';
import { setRoute } from '../Store/Route.store';
import { colorpallet } from '../Components/color/color';
import { Avatar } from 'react-native-elements';













const CustomDrawerContent = (props: any) => {


    return (
        <DrawerContentScrollView {...props}>


            <DrawerItemList {...props} />
            <View style={tw`flex flex-row w-full items-center justify-between mt-8`}>
                <Avatar
                    size={20}
                    rounded
                    containerStyle={[tw`w-[114px] h-[114px] pb-4 `, { zIndex: 15 }]}
                    source={require('@/assets/img/camachologo.png')}

                />

                <View style={tw`flex  items-center justify-around `}>
                    <Text style={tw` text-white text-lg uppercase mx-1 `}>grupo</Text>
                    <Text style={tw`font-bold text-white text-xl uppercase mx-1 `}>Camacho Fire</Text>

                </View>



                

            </View>



        </DrawerContentScrollView>
    );
};

const Routes = () => {

    // const Stack = createStackNavigator();

    const Drawer = createDrawerNavigator();
    const dispatch = useAppDispatch()
    const data = useAppSelector((state: RootState) => state.RouteSlice);

    const handleSetRoute = (name: string) => {

        if (!data.routes.length) {
            dispatch(
                setRoute({ routes: [name] }));
        } else {
            dispatch(
                setRoute({ routes: [...data.routes, name] }));
        }
    };

    return (
        <GestureHandlerRootView style={tw`flex-1 bg-[${colorpallet.primary}]`} >
            <Drawer.Navigator initialRouteName="Login" screenOptions={{
                swipeEdgeWidth: 0,
                drawerStyle:{
                    backgroundColor:colorpallet.primary,
                    maxWidth:300
                }
            }}  drawerContent={props => <CustomDrawerContent {...props} />} >




                <Drawer.Screen name="Login" component={Login} options={{
                    headerShown: false,
                    drawerLabel: () => null, // Oculta el ítem en el drawer
                    drawerItemStyle: { display: 'none' },
                    swipeEnabled: false

                }} />



                <Drawer.Screen name="Inicio" component={Inicio}

                    listeners={{
                        focus: () => handleSetRoute('Inicio')
                    }}
                    options={{
                        headerShown: false,
                        drawerLabel: () => null, // Oculta el ítem en el drawer
                        drawerItemStyle: { display: 'none' }

                    }} />


                <Drawer.Screen name="Notificaciones" component={Notificaciones}

                    listeners={{
                        focus: () => handleSetRoute('Notificaciones')
                    }}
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
