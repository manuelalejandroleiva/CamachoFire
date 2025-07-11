import { AxiosResponse } from "axios";
import ApiService from "./api.service";

import AxiosHeaders from "./axiosheaders.service";
import { ResponseCLient } from "../Interfaces/ClientInterface";
import { Clients } from "../Interfaces/ClientLightInterface";


class ClientesService {
  async getCLiente(): Promise<Clients | Error> {
    
    try {
      const response = await ApiService.api.get('clients/lite', {
        headers: (await AxiosHeaders.headersWithCredentials())
      });

      return response.data;
    } catch (error) {
      
      
      return error as Error; // Return null in case of an error
    }
  }

  async getExtinguishers(sucursal:number):Promise<Clients| Error>{
    try {

      const response=await ApiService.api.get(`offices/${sucursal}`,{
        headers: (await AxiosHeaders.headersWithCredentials())
      })
      return response.data
      
    } catch (error) {
      return error as Error
      
    }
  }



  async searchCliente(data:string):Promise<Clients| Error>{
    try {
      const response = await ApiService.api.get(`clients/lite?search=${data}`, {
        headers: (await AxiosHeaders.headersWithCredentials())
      });

      return response.data;
    } catch (error) {
      
      
      return error as Error; // Return null in case of an error
    }

  }


  async getallData():Promise<any| Error>{

    try {
      const response = await ApiService.api.get(`mobile/extinguishers/technician`, {
        headers: await AxiosHeaders.headersWithCredentials(),
        validateStatus:(status)=>{
          return status>=200 && status<=500

        }
      });

      return response.data;
    } catch (error) {
      return error as Error; // Return null in case of an error
    }


  }



}

const singleton = new ClientesService();
export default singleton;