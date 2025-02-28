import { AxiosResponse } from "axios";
import ApiService from "./api.service";

import AxiosHeaders from "./axiosheaders.service";
import { ResponseCLient } from "../Interfaces/ClientInterface";


class ClientesService {
  async getCLiente(): Promise<AxiosResponse<ResponseCLient> | null> {
    
    try {
      const response = await ApiService.api.get('clients', {
        headers: (await AxiosHeaders.headersWithCredentials())
      });

      return response.data;
    } catch (error) {
      //@ts-ignore
      console.log('Error during login:', error.request);
      return null; // Return null in case of an error
    }
  }
}

const singleton = new ClientesService();
export default singleton;