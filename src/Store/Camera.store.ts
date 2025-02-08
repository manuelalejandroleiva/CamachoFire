import { createSlice, PayloadAction } from "@reduxjs/toolkit";



export interface CameraActive {
  active:boolean
  
  
}

const initialState: CameraActive = {
   active:false
    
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
