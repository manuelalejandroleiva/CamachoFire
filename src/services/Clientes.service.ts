import { AxiosResponse } from "axios";
import ApiService from "./api.service";

import AxiosHeaders from "./axiosheaders.service";
import { ResponseCLient } from "../Interfaces/ClientInterface";


class ClientesService {
  async getCLiente(): Promise<AxiosResponse<ResponseCLient> | Error> {
    
    try {
      const response = await ApiService.api.get('clients', {
        headers: (await AxiosHeaders.headersWithCredentials())
      });

      return response.data;
    } catch (error) {
      
      
      return error as Error; // Return null in case of an error
    }
  }
}

const singleton = new ClientesService();
export default singleton;