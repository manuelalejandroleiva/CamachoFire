import { Keyboard } from "react-native"
import { Authpayload, TokenData } from "../Interfaces/AuthInterfaces"
import AuthService from "../services/Auth.service"
import TokenService from '../services/token.service'
import { navigates } from "@/RootNavigation"
import { useToast } from "react-native-toast-notifications"
import { colorpallet } from "../Components/color/color"
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { useState } from "react"

export const useAuth = () => {

    const toast = useToast()
    


    const handleAuth = async (username: string, password: string) => {
        const authpayload: Authpayload = {
            userName: username,
            password: password
        }
        const request = await AuthService.login(authpayload)
       
        if (request && request.data) {      
            const excecutequery = request.data
            
            await TokenService.setToken({
              token: excecutequery.token as string,
              user: excecutequery.user,
              msg: excecutequery.msg,
              code: excecutequery.code,
              error: null
            });
            Keyboard.dismiss();
            navigates('Inicio')
        } else {
            showToast("Usuario o password incorrecto", "danger");
        }

    }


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


    return { handleAuth, showToast }
}