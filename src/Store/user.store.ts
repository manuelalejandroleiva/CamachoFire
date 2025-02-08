import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../Interfaces/AuthInterfaces";






const initialState: User = {
  id: 0,
  name: "",
  lastNames: "",
  email: "",
  userName: "",
  userLogo: null,
  country: null,
  state: "",
  city: "",
  zip: "",
  neighborhood: "",
  street: "",
  extNumber: "",
  intNumber: "",
  phone: "",
  cellphone: "",
  status: false,
  position: "",
  createdAt: "",
  updatedAt: "",
  warehouse_idwarehouse: 0,
  roles_idroles: 0,
  clients_idclient: null,
  offices_idoffice: null
};

const userSlice = createSlice({
  name: "UserStore",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      return {
        ...state,
        ...action.payload,
        
      };
    },
    resetUser: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

export default userSlice.reducer;

export const { setUser, resetUser } = userSlice.actions;
