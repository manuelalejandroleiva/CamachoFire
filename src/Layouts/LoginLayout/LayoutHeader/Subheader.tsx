import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { tw } from '@/lib'
import { colorpallet } from '@/src/Components/color/color'
interface Props {
    title?: string,
    group?: string,
    motivo?:string
    total?: number,
    msg?:string
}

const Subheader = ({ title, group, total,motivo,msg="Hola Manuel" }: Props) => {
    const date = new Date()
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    //@ts-ignore
    const formatteddate = date.toLocaleDateString('es-ES', opciones)
    const mensajeformateado=msg.includes('usuario') && msg.replace('usuario',' ' )
    return (
        <View style={[tw`flex w-full min-h-[150px] bg-[${colorpallet.primary}] items-start justify-center border-b border-white rounded-b-xl`, { zIndex: 0 }]}>
            {title ? <View style={tw`flex w-full items-start justify-start`}>
                <Text style={tw`text-white font-bold text-2xl px-6`}>{title}</Text>

                <Text style={tw`text-white  text-lg px-6`}>{group}</Text>
                {motivo && <Text style={tw`text-white  text-lg px-6`}>Motivo de Visita:{motivo}</Text>}
                <Text style={tw`text-white  text-lg px-6`}>Total de extintores en la sucursal:{total}</Text>
            </View> :
                <><Text style={tw`text-white font-bold text-2xl px-6`}>{mensajeformateado}</Text><Text style={tw`text-white font-semibold text-lg px-6`}>{formatteddate}</Text></>}

        </View>

    )
}

export default Subheader

const styles = StyleSheet.create({})