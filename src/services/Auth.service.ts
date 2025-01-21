import { AxiosResponse } from "axios";
import ApiService from "./api.service";
import { Authpayload } from "../Interfaces/AuthInterfaces";


class AuthService {
  async login(input: Authpayload): Promise<AxiosResponse<any> | null> {
    
    try {
      const response = await ApiService.api.post('auth/login',input);

      return response;
    } catch (error) {
      //@ts-ignore
      console.log('Error during login:', error.request);
      return null; // Return null in case of an error
    }
  }
}

const singleton = new AuthService();
export default singleton;