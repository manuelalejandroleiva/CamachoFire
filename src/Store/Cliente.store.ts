import { createSlice, PayloadAction } from "@reduxjs/toolkit";




export interface CLienteSucursal{
    id:number,
    matriz?:boolean
    companyName:string,
    extintores?:number
}

export interface Cliente {
    id?:number,
    comercialName?: string,
    companyName?: string,
    contactName?: string,
    sucursales?: CLienteSucursal[],
    sucursales_copy?:CLienteSucursal[],
    counter?:number


}

const initialState: Cliente = {
    id:0,
    comercialName: "",
    companyName: "",
    contactName: "",
    sucursales: [],
    sucursales_copy:[],
    counter:0
};

const ClienteSlice = createSlice({
    name: "ClienteStore",
    initialState,
    reducers: {
        setCliente: (state, action: PayloadAction<Cliente>) => {
            
            return {
                ...state,
                ...action.payload,

            };
        },
        resetCliente: (state) => {
            return {
                ...initialState,
            };
        },
    },
});

export default ClienteSlice.reducer;

export const { setCliente, resetCliente } = ClienteSlice.actions;
