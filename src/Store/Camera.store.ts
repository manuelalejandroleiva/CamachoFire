import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface CameraActive {
  active:boolean,
  start_native?:boolean
  
  
}

const initialState: CameraActive = {
   active:false,
   start_native:false
    
};

const CameraSlice = createSlice({
  name: "CameraStore",
  initialState,
  reducers: {
    setCamera: (state, action: PayloadAction<CameraActive>) => {
      return {
        ...state,
        ...action.payload,
        
      };
    },
    resetCamera: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default CameraSlice.reducer;

export const { setCamera, resetCamera } = CameraSlice.actions;
