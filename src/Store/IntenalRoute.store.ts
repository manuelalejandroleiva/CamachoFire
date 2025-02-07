import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface RouteInternal {
  route:string,
  code?:string
  
  
  
}

const initialState: RouteInternal = {
    route: "",
    code:""
    
    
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
  },
});

export default RouteInternalSliceDigital.reducer;

export const { setRouteInternalDigital, resetRouteInternalDigital } = RouteInternalSliceDigital.actions;
