export interface TokenData {
  msg: string;
  code: number;
  user: User;
  token: string;
  error: null;
}

export interface User {
  id: number;
  name: string;
  
  lastNames: string;
  email: string;
  userName: string;
  userLogo: string | null;
  country: string | null;
  state: string;
  city: string;
  zip: string;
  neighborhood: string;
  street: string;
  extNumber: string;
  intNumber: string;
  phone: string;
  cellphone: string;
  status: boolean;
  position: string;
  createdAt: string;
  updatedAt: string;
  warehouse_idwarehouse: number;
  roles_idroles: number;
  clients_idclient: null;
  offices_idoffice: null;
}


export interface Authpayload{
  userName:string,
  password:string
}
