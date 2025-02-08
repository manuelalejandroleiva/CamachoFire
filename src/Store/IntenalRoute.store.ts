import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define la estructura para Data, ahora con `name` y `code`
export interface Data {
    // El nombre es obligatorio
  name?:string,
  code?: string;  // El código es opcional
}

export interface RouteInternal {
  route?: string;  // La ruta puede ser opcional
  name: string;
  code?: Data[];  // Este campo contendrá un arreglo de Data con `name` y `code`
}

const initialState: RouteInternal = {
  route: "",
  name:"",
  code: [],
};

const RouteInternalSliceDigital = createSlice({
  name: "RouteInternalStore",
  initialState,
  reducers: {
    setRouteInternalDigital: (state, action: PayloadAction<RouteInternal>) => {
      return {
        ...state,
        ...action.payload,
      };
    },
    resetRouteInternalDigital: (state) => {
      return {
        ...initialState,
      };
    },
    updateCodeForName: (state, action: PayloadAction<{ name: string, code: string }>) => {
      const { name, code } = action.payload;
      if (state.name === name) {
        state.code = [...(state.code ?? []), { code }];
      } else {
        state.name = name;
        state.code = [{ code }];
      }
    },
    // Este reducer actualiza el código y el nombre
    
  },
});

export default RouteInternalSliceDigital.reducer;

export const { setRouteInternalDigital, resetRouteInternalDigital,updateCodeForName } = RouteInternalSliceDigital.actions;
