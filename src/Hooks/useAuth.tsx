import { Keyboard } from "react-native"
import { Authpayload, TokenData } from "../Interfaces/AuthInterfaces"
import AuthService from "../services/Auth.service"
import TokenService from '../services/token.service'
import { navigates } from "@/RootNavigation"
import { useToast } from "react-native-toast-notifications"
import { colorpallet } from "../Components/color/color"
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { useNetInfo } from '@react-native-community/netinfo';
import bcrypt from 'react-native-bcrypt';
import { useSQLiteContext } from "expo-sqlite"
import { drizzle } from "drizzle-orm/expo-sqlite"
import *  as schema from '@/db/schema'

export const useAuth = () => {

    const toast = useToast()
    const { isConnected } = useNetInfo();

    const db = useSQLiteContext()
    const dri = drizzle(db, { schema })



  

    const addUser = async (user: { user: string, password: string, token: string }) => {
        try {
            // Correct query to find existing user
            const existingUsers = await dri.query.User.findFirst({
                where: (fields, operators) => operators.eq(fields.username, user.user),
            });

            // Since findMany returns an array, check if it's empty
            if (existingUsers) {
                const newUser = {
                    username: user.user,
                    password: user.password, // Hash this before storing
                    token: user.token
                };
    
                await dri.insert(schema.User).values([newUser]);
                //Si la longitud de la lista es cero entonces inserta el usuario en la DB y navega hacia el inicio
                navigates('Inicio');
            } else {
                //Si encuentra ese usuario en la db significa que esta insertado y no volvera a insertarlo otra ves asi que 
                //navegara hacia el inicio directo
                navigates('Inicio');
            }
        } catch (error) {
            console.error("Database error:", error);
        }
    };
    



    const handleAuth = async (username: string, password: string) => {
        const authpayload: Authpayload = {
            userName: username,
            password: password
        };

        if (isConnected) {
            const request = await AuthService.login(authpayload);
            if (request && request.data) {
                const excecutequery = request.data;
                await TokenService.setToken({
                    token: excecutequery.token as string,
                    user: excecutequery.user,
                    msg: excecutequery.msg,
                    code: excecutequery.code,
                    error: null
                });

                Keyboard.dismiss();
                // navigates('Inicio');
                await addUser({
                    user: authpayload.userName,
                    password: authpayload.password,
                    token: excecutequery.token as string
                });

            } else {
                showToast("Usuario o password incorrecto", "danger");
            }
        } else {
            // Fetch the user from the database
            const existingUsers = await dri.query.User.findFirst({
                where: (fields, operators) => 
                    operators.and(
                        operators.eq(fields.username, authpayload.userName),
                        operators.eq(fields.password, authpayload.password)
                    ),
            });
            
    

            // Check if the user exists and the password matches
            if (existingUsers) {
                navigates('Inicio')
            } else {
                showToast("Usuario no encontrado", "danger");
            }
        }
    };



    const showToast = (msg: string, type: string) => {
        toast.show(msg, {
            placement: "bottom",
            type: type,
            duration: 3000,
            successColor: colorpallet.red,
            //@ts-ignore
            successIcon: <FontAwesome name="check" size={18} color={"white"} />,
        });
    };


    const closeSession=async()=>{
        const remove=await TokenService.removeToken()
        navigates('Login')


    }


    return { handleAuth, showToast,closeSession }
}
