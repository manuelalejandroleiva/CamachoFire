import { AxiosResponse } from "axios";
import ApiService from "./api.service";

import AxiosHeaders from "./axiosheaders.service";

import { Extinguisher, ExtinguisherData } from "../Interfaces/ExtinguisherInterface";


class ExtinguisherService {
  async getExtinguishersbySucursal(sucursal:number): Promise<AxiosResponse<any[]> | null> {

    try {
      const response = await ApiService.api.get(`clientextinguisher/${sucursal}`, {
        headers: (await AxiosHeaders.headersWithCredentials())
      });

      return response.data;
    } catch (error) {
      //@ts-ignore
      console.log('Error during fetching the data:', error.request);
      return null; // Return null in case of an error
    }
  }


  async getExtinguishers(): Promise<AxiosResponse<ExtinguisherData[]> | null> {

    try {
      const response = await ApiService.api.get(`extinguishers`, {
        headers: (await AxiosHeaders.headersWithCredentials())
      });

      return response.data;
    } catch (error) {
      //@ts-ignore
      console.log('Error during fetching the data:', error.request);
      return null; // Return null in case of an error
    }
  }
}





const singleton = new ExtinguisherService();
export default singleton;