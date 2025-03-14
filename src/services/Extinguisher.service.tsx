import { AxiosResponse } from "axios";
import ApiService from "./api.service";

import AxiosHeaders from "./axiosheaders.service";

import { Extinguisher, ExtinguisherData, ExtinguisherSucursal, ExtinguisherSucursalData, ExtintorForm, ResponseExtintor } from "../Interfaces/ExtinguisherInterface";


class ExtinguisherService {
  async getExtinguishersbySucursal(sucursal:number,office:number): Promise<AxiosResponse<ExtinguisherSucursalData[]> | null> {
    
   
    try {
      const response = await ApiService.api.get(`clientextinguisher/${sucursal}/${office}`, {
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




  async  postExtinguishers(data: ExtintorForm): Promise<any | null> {
    console.log(data)
    
    
    try {
        const response = await fetch(ApiService.api.getUri()+`clientextinguisher/${data.idClient}/newClientExtinguisher`, {
            method: 'POST',
            headers: await AxiosHeaders.headersWithCredentials(),
            body: JSON.stringify(data)
        });
        return response.json();
    } catch (error) {
        console.log('Error during fetching the data:', error);
        return null;
    }
}

}





const singleton = new ExtinguisherService();
export default singleton;