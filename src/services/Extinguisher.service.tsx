import { AxiosResponse } from "axios";
import ApiService from "./api.service";

import AxiosHeaders from "./axiosheaders.service";

import { BulkExtinguisherResponse, ClientExtinguisher, Extinguisher, ExtinguisherData, Extinguishers, ExtinguisherSucursal, ExtinguisherSucursalData, ExtintorForm, ResponseExtintor } from "../Interfaces/ExtinguisherInterface";


class ExtinguisherService {
  async getExtinguishersbySucursal(sucursal: number, office: number): Promise<AxiosResponse<ExtinguisherSucursalData[]> | null> {
    try {
      const response = await ApiService.api.get(`clientextinguisher/${sucursal}/${office}`, {
        headers: (await AxiosHeaders.headersWithCredentials())
      });
      return response.data;
    } catch (error) {
      //@ts-ignore
      console.log('Error during fetching the data:', error);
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
      console.log('Error during fetching the data:', error);
      return null; // Return null in case of an error
    }
  }




  async postExtinguishers(data: ExtintorForm): Promise<any | null> {
    console.log(data)

    try {
      const response = await fetch(ApiService.api.getUri() + `clientextinguisher/${data.idClient}/newClientExtinguisher`, {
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



  async bulkExtinguisher(
    clientExtinguishers: { clientExtinguishers: ClientExtinguisher[] }
  ): Promise<AxiosResponse<BulkExtinguisherResponse> | null> {
    
    try {
      const response = await ApiService.api.post(`clientextinguisher/bulkCreateClientExtinguishers`, clientExtinguishers, {
        headers: (await AxiosHeaders.headersWithCredentials()),
        validateStatus: (status) => {
          return status >= 200 && status <= 500; // default
        },
      });
      
      return response.data;
    } catch (error) {
      //@ts-ignore
      console.log( error);
      return null; // Return null in case of an error
    }
  }

}





const singleton = new ExtinguisherService();
export default singleton;