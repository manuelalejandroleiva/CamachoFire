import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ExtinguisherSucursalData } from "../Interfaces/ExtinguisherInterface";



export interface RouteAppsGeneral {
  route:string,
  id:number,
  instance?:ExtinguisherSucursalData
  
  
}

const initialState: RouteAppsGeneral = {
    route: "",
    id:0
    
};

const RouteGeneralSlice = createSlice({
  name: "RouteGeneralStore",
  initialState,
  reducers: {
    setRouteGeneral: (state, action: PayloadAction<RouteAppsGeneral>) => {
      return {
        ...state,
        ...action.payload,
        
      };
    },
    resetRouteGeneral: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default RouteGeneralSlice.reducer;

export const { setRouteGeneral, resetRouteGeneral } = RouteGeneralSlice.actions;
