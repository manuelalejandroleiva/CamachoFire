import { createSlice, PayloadAction } from "@reduxjs/toolkit";






export interface Cliente {
    idCLiente?:number,
    officeId?:number,
    modifier?:number,
    cantidad?:number


}

const initialState: Cliente = {
   idCLiente:0,
   officeId:0,
   modifier:0
};

const ClienteExtintorSlice = createSlice({
    name: "ClienteExtintorStore",
    initialState,
    reducers: {
        setClienteExtintor: (state, action: PayloadAction<Cliente>) => {
            return {
                ...state,
                ...action.payload,

            };
        },
        resetClienteExtintor: (state) => {
            return {
                ...initialState,
            };
        },
    },
});

export default ClienteExtintorSlice.reducer;

export const { setClienteExtintor, resetClienteExtintor } = ClienteExtintorSlice.actions;
