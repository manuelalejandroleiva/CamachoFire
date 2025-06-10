import { AxiosResponse } from "axios";
import ApiService from "./api.service";

import AxiosHeaders from "./axiosheaders.service";

import { BulkExtinguisherResponse, ClientExtinguisher, ClientExtinguisherForm, Extinguisher, ExtinguisherData, Extinguishers, ExtinguisherSucursalData, ExtintorForm, ResponseExtintor, ResponseReplaceTag } from "../Interfaces/ExtinguisherInterface";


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




  async postExtinguishers(data: ExtintorForm): Promise<AxiosResponse<any> | null> {


    try {
      const response = await ApiService.api.post(`clientextinguisher/${data.idClient}/newClientExtinguisher`, data, {
        headers: (await AxiosHeaders.headersWithCredentials()),
        validateStatus: (status) => {
          return status >= 200 && status <= 500; // default
        },
      });

      return response.data;
    } catch (error) {
      //@ts-ignore
      console.log(error);
      return null; // Return null in case of an error
    }


  }


  async Replacetag(data: ClientExtinguisherForm): Promise<AxiosResponse<ResponseReplaceTag> | null> {
    console.log(await AxiosHeaders.headersWithCredentials())
    try {
      const payload: Pick<ClientExtinguisherForm, 'extinguisherLabelCode'> = {
        extinguisherLabelCode: data.extinguisherLabelCode,
      };

      const response = await ApiService.api.put(
        `clientextinguisher/${data.idcliente}/replaceClientExtinguisherLabel/${data.clientextinguisherId}`,
        payload,
        {
          headers: await AxiosHeaders.headersWithCredentials(),
          validateStatus: (status) => status >= 200 && status <= 500,
        }
      );

      return response.data;
    } catch (error) {
      // @ts-ignore
      console.log(error);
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
      console.log(error);
      return null; // Return null in case of an error
    }
  }

}





const singleton = new ExtinguisherService();
export default singleton;