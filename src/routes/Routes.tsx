import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { Suspense, useEffect, useMemo, useState } from 'react'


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
import Home from '../Icons/Home';
import ArrowSign from '../Icons/ArrowSign';
import Rutas from '../screens/Rutas/Rutas';
import Sucursales from '../screens/Sucursales/Sucursales';
import MenuAccion from '../screens/Menu/MenuAccion';
import RutasGenerales from '../screens/Rutas/RutasGenerales';
import Geolocation from '../screens/Geolocation/Geolocation';
import Extintores from '../screens/ExtintoresPrestamos/Extintores';
import Reporteador from '../screens/Reporteador/Reporteador';
import ExtintoresClientes from '../screens/ExtintoresClientes/ExtintoresClientes';
import Inspeccion from '../screens/Inspeccion/Inspeccion';
import Extintor from '../screens/ExtintoresClientes/Extintor';
import ReplaceTag from '../screens/ExtintoresClientes/ReplaceTag';
import NewExtinguisher from '../screens/NewExtinguisher/NewExtinguisher';
import ExtinguisherInspeccion from '../screens/ExtintoresClientes/ExtinguisherInspeccion';
import ReporteInspeccion from '../screens/Reporteinspeccion/ReporteInspeccion';
import ResumenInspeccion from '../screens/Reporteinspeccion/ResumenInspeccion';
import Signature from '../screens/Reporteinspeccion/Signature';
import Signatures from '../screens/Reporteinspeccion/Signature';
import OrdenesServicios from '../screens/OrdenesServicios /OrdenesServicios';
import OrdenServicioLotes from '../screens/OrdenesServicios /OrdenServicioLotes';
import OrdenesServiciosLotesList from '../screens/OrdenesServicios /OrdenesServiciosLotesList';
import InformationPago from '../screens/OrdenesServicios /InformationPago';
import EvidenciaRecoleccion from '../screens/OrdenesServicios /EvidenciaRecoleccion';
import ResumenOrden from '../screens/OrdenesServicios /ResumenOrden';
import SignatureRecoleccion from '../screens/OrdenesServicios /SignatureRecoleccion';
import ReporteOrden from '../screens/ReporteOrden/ReporteOrden';
import CatalogoClientes from '../screens/CatalogoClientes/CatalogoClientes';
import SucursalesClientes from '../screens/CatalogoClientes/SucursalesClientes';
import OrdenServicioLoteProperties from '../screens/OrdenesServicios /OrdenServicioLoteProperties';
import QrCode from '../screens/QrCode/QrCode';
import Evidence from '../screens/Evidence/Evidence';
import ExtintoresSucursal from '../screens/ExtintoresSucursal/ExtintoresSucursal';
import NewExtinguisherSucursal from '../screens/SucursalExtinguisherNew/NewExtinguisherSucursal';

import { SQLiteProvider, openDatabaseSync } from 'expo-sqlite'
import { drizzle } from 'drizzle-orm/expo-sqlite';
import migrations from '@/drizzle/migrations';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator'
import TokenService from '@/src/services/token.service'
import { databasename } from '@/App';
import SucursalesNew from '../screens/CatalogoClientes/SucursalesNew';










const CustomDrawerContent = (props: any) => {
    return (
        <DrawerContentScrollView {...props}>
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

            <DrawerItemList {...props} />

            <View style={tw`flex flex-row w-full items-center justify-between mt-8`}>
                <Avatar
                    size={10}
                    rounded
                    containerStyle={[tw`w-[80px] h-[80px]  `, { zIndex: 15 }]}
                    source={require('@/assets/img/account_circle.png')}

                />

                <View style={tw`flex  items-center justify-start `}>

                    <Text style={tw`font-bold text-white text-lg uppercase mx-1 `}>Nombre Apellido</Text>
                </View>





            </View>





        </DrawerContentScrollView>
    );
};

const Routes = () => {

    const Drawer = createDrawerNavigator();
    const dispatch = useAppDispatch()
    const data = useAppSelector((state: RootState) => state.RouteSlice);




    const handleSetRoute = (name: string) => {

        if (!data.routes.length) {
            dispatch(
                setRoute({ routes: [name], name_route: name }));
        } else {
            dispatch(
                setRoute({ routes: [...data.routes, name], name_route: name }));
        }
    };




    // useDisableBackOnScreens(["Login", "Inicio"]); // Bloquea en estas pantallas

    return (

        <Suspense fallback={<ActivityIndicator size={'large'} color={colorpallet.blue_orange} />} >
            <SQLiteProvider
                databaseName={databasename}
                options={{ enableChangeListener: true }}
                useSuspense>
                <GestureHandlerRootView style={tw`flex-1 bg-[${colorpallet.primary}]`}  >
                    <Drawer.Navigator initialRouteName="Login" screenOptions={({ route }) => ({

                        drawerStyle: {
                            backgroundColor: colorpallet.primary,
                            maxWidth: 300
                        },
                        swipeEnabled: !(route.name === 'Login' || route.name === 'Inicio')
                    })} drawerContent={props => <CustomDrawerContent {...props} />} >

                        <Drawer.Screen name="Login" component={Login} options={{
                            headerShown: false,
                            drawerLabel: () => null, // Oculta el ítem en el drawer
                            drawerItemStyle: { display: 'none' },
                            swipeEnabled: false,


                        }} />



                        <Drawer.Screen
                            name="Inicio"
                            component={Inicio}
                            listeners={{
                                focus: () => handleSetRoute('Inicio'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },
                                drawerItemStyle: { marginVertical: 8 },
                                drawerIcon: () => <Home color='white' />,
                                swipeEnabled: false


                            }}
                        />
                        <Drawer.Screen
                            name="Catálogo de clientes"
                            component={Rutas}
                            listeners={{
                                focus: () => handleSetRoute('Catálogo de clientes'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },
                                drawerItemStyle: { marginVertical: 8 },
                                drawerIcon: () => <Image source={require('@/assets/img/directions.png')} />,


                            }}
                        />



                        <Drawer.Screen name="Extintor" component={Extintor}

                            listeners={{
                                focus: () => handleSetRoute('Extintor')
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


                        <Drawer.Screen
                            name="Ruta"
                            component={RutasGenerales}
                            listeners={{
                                focus: () => handleSetRoute('Ruta'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },
                                drawerItemStyle: { marginVertical: 8 },
                                drawerIcon: () => <Image source={require('@/assets/img/directions.png')} />,


                            }}
                        />
                        {/* <Drawer.Screen
                    name="Extintores de préstamo"
                    component={Inicio}
                    listeners={{
                        focus: () => handleSetRoute('Extintores de préstamo'),
                    }}
                    options={{
                        headerShown: false,
                        drawerLabelStyle: {
                            color: 'white'
                        },

                        drawerIcon: () => <Image source={require('@/assets/img/fire_extinguisher.png')} />,


                    }}
                /> */}


                        <Drawer.Screen
                            name="Órdenes de servicio"
                            component={Inicio}
                            listeners={{
                                focus: () => handleSetRoute('Órdenes de servicio'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },
                                drawerItemStyle: { marginVertical: 8 },
                                drawerIcon: () => <Image source={require('@/assets/img/warehouse.png')} />,


                            }}
                        />
                        <Drawer.Screen
                            name="Reportes de inspección"
                            component={Inicio}
                            listeners={{
                                focus: () => handleSetRoute('Cobros realizados'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },
                                drawerItemStyle: { marginVertical: 8 },
                                drawerIcon: () => <Image source={require('@/assets/img/monetization_on.png')} />,


                            }}
                        />
                        <Drawer.Screen
                            name="Extintores de préstamo"
                            component={Inicio}
                            listeners={{
                                focus: () => handleSetRoute('Extintores de préstamo'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },
                                drawerItemStyle: { marginVertical: 8 },
                                drawerIcon: () => <Image source={require('@/assets/img/monetization_on.png')} />,


                            }}
                        />
                        <Drawer.Screen
                            name="Reporteador"
                            component={Reporteador}
                            listeners={{
                                focus: () => handleSetRoute('Reporteador'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },
                                drawerItemStyle: { marginVertical: 8 },
                                drawerIcon: () => <Image source={require('@/assets/img/monetization_on.png')} />,


                            }}
                        />
                        <Drawer.Screen
                            name="Sincronizar"
                            component={Inicio}
                            listeners={{
                                focus: () => handleSetRoute('Sincronizar'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },

                                drawerIcon: () => <Image source={require('@/assets/img/backup.png')} />,


                            }}
                        />


                        <Drawer.Screen
                            name="NBranch"
                            component={SucursalesNew}
                            listeners={{
                                focus: () => handleSetRoute('NBranch'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },

                                drawerIcon: () => <Image source={require('@/assets/img/backup.png')} />,


                            }}
                        />

                        <Drawer.Screen
                            name="Preguntas frecuentes"
                            component={Inicio}
                            listeners={{
                                focus: () => handleSetRoute('Preguntas frecuentes'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },
                                drawerItemStyle: { marginVertical: 8 },
                                drawerIcon: () => <Image source={require('@/assets/img/help.png')} />,


                            }}
                        />




                        <Drawer.Screen
                            name="Acerca de..."
                            component={Inicio}
                            listeners={{
                                focus: () => handleSetRoute('Acerca de...'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },

                                drawerIcon: () => <Image source={require('@/assets/img/info.png')} />,


                            }}
                        />


                        <Drawer.Screen
                            name="Cerrar sesión"
                            component={Inicio}
                            listeners={{
                                focus: () => handleSetRoute('Cerrar sesión'),
                            }}
                            options={{
                                headerShown: false,
                                drawerLabelStyle: {
                                    color: 'white'
                                },

                                drawerIcon: () => <Image source={require('@/assets/img/logout.png')} />,


                            }}
                        />


                        <Drawer.Screen name="Sucursales" component={Sucursales}

                            listeners={{
                                focus: () => handleSetRoute('Sucursales')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="MenuAccion" component={MenuAccion}

                            listeners={{
                                focus: () => handleSetRoute('MenuAccion')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />



                        <Drawer.Screen name="RutasAccion" component={Rutas}

                            listeners={{
                                focus: () => handleSetRoute('RutasAccion')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="GeoLocation" component={Geolocation}

                            listeners={{
                                focus: () => handleSetRoute('GeoLocation')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />

                        <Drawer.Screen name="ExtintoresPrestamos" component={Extintores}

                            listeners={{
                                focus: () => handleSetRoute('ExtintoresPrestamos')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="ExtintoresCliente" component={ExtintoresClientes}

                            listeners={{
                                focus: () => handleSetRoute('ExtintoresCliente')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="ExtintoresClienteDetalles" component={Extintor}

                            listeners={{
                                focus: () => handleSetRoute('ExtintoresClienteDetalles')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="InspeccionCliente" component={Inspeccion}

                            listeners={{
                                focus: () => handleSetRoute('InspeccionCliente')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />
                        <Drawer.Screen name="ReplaceTag" component={ReplaceTag}

                            listeners={{
                                focus: () => handleSetRoute('ReplaceTag')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />



                        <Drawer.Screen name="NewExtinguisher" component={NewExtinguisher}

                            listeners={{
                                focus: () => handleSetRoute('NewExtinguisher')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="NewExtinguisherInspeccion" component={ExtinguisherInspeccion}

                            listeners={{
                                focus: () => handleSetRoute('NewExtinguisherInspeccion')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="ReporteInspeccion" component={ReporteInspeccion}

                            listeners={{
                                focus: () => handleSetRoute('ReporteInspeccion')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />
                        <Drawer.Screen name="ResumenInspeccion" component={ResumenInspeccion}

                            listeners={{
                                focus: () => handleSetRoute('ResumenInspeccion')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="Signatures" component={Signatures}

                            listeners={{
                                focus: () => handleSetRoute('Signatures')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="OrdenesServicios" component={OrdenesServicios}

                            listeners={{
                                focus: () => handleSetRoute('OrdenesServicios')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />



                        <Drawer.Screen name="OrdenServicioLotes" component={OrdenServicioLotes}

                            listeners={{
                                focus: () => handleSetRoute('OrdenServicioLotes')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />



                        <Drawer.Screen name="OrdenesServiciosLotesList" component={OrdenesServiciosLotesList}

                            listeners={{
                                focus: () => handleSetRoute('OrdenesServiciosLotesList')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />



                        <Drawer.Screen name="Informationpago" component={InformationPago}

                            listeners={{
                                focus: () => handleSetRoute('Informationpago')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />

                        <Drawer.Screen name="EvidenciaRecoleccion" component={EvidenciaRecoleccion}

                            listeners={{
                                focus: () => handleSetRoute('EvidenciaRecoleccion')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />

                        <Drawer.Screen name="ResumenOrden" component={ResumenOrden}

                            listeners={{
                                focus: () => handleSetRoute('ResumenOrden')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />

                        <Drawer.Screen name="FirmaRecoleccion" component={SignatureRecoleccion}

                            listeners={{
                                focus: () => handleSetRoute('FirmaRecoleccion')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="ReporteOrden" component={ReporteOrden}

                            listeners={{
                                focus: () => handleSetRoute('ReporteOrden')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="CatalogoClientes" component={CatalogoClientes}

                            listeners={{
                                focus: () => handleSetRoute('CatalogoClientes')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />
                        <Drawer.Screen name="SucursalesCliente" component={SucursalesClientes}

                            listeners={{
                                focus: () => handleSetRoute('SucursalesCliente')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="OrdenServicioProperties" component={OrdenServicioLoteProperties}

                            listeners={{
                                focus: () => handleSetRoute('OrdenServicioProperties')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />

                        <Drawer.Screen name="Qrcode" component={QrCode}

                            listeners={{
                                focus: () => handleSetRoute('Qrcode')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />

                        <Drawer.Screen name="Evidence" component={Evidence}

                            listeners={{
                                focus: () => handleSetRoute('Evidence')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />


                        <Drawer.Screen name="ExtintoresSucursal" component={ExtintoresSucursal}

                            listeners={{
                                focus: () => handleSetRoute('ExtintoresSucursal')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />



                        <Drawer.Screen name="NewExtinguisherSucursal" component={NewExtinguisherSucursal}

                            listeners={{
                                focus: () => handleSetRoute('NewExtinguisherSucursal')
                            }}
                            options={{
                                headerShown: false,
                                drawerLabel: () => null, // Oculta el ítem en el drawer
                                drawerItemStyle: { display: 'none' }

                            }} />

                    </Drawer.Navigator>
                </GestureHandlerRootView>


            </SQLiteProvider>




        </Suspense>




    )
}

export default Routes

const styles = StyleSheet.create({})
