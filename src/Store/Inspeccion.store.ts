import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface InspeccionFlow {
  name?:string,
  extintor?:string
  
  
}

const initialState: InspeccionFlow = {
    name:"",
    extintor:""
    
};

const InspeccionSlice = createSlice({
  name: "InspeccionStore",
  initialState,
  reducers: {
    setInspeccion: (state, action: PayloadAction<InspeccionFlow>) => {
      return {
        ...state,
        ...action.payload,
        
      };
    },
    resetInspeccion: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default InspeccionSlice.reducer;

export const { setInspeccion, resetInspeccion } = InspeccionSlice.actions;
