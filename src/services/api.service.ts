import axios, { AxiosInstance } from "axios";

import TokenService from "./token.service";
import { navigates } from "@/RootNavigation";




const baseURL = process.env.API_URL_LOGIN;



class ApiService {
  api: AxiosInstance;


 
  constructor() {
    //This is temporary for the login functionality
    this.api = axios.create({
      baseURL: baseURL,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
    //This is the original

    this.api.interceptors.response.use(
      (res) => {
        return res;
      },
      async (err) => {
        // const originalConfig = err.config;
        if (err.response) {
          if (err.response.status == 401 ) {
            await TokenService.removeToken()
            navigates('Login');
          }

        }

        return Promise.reject(err);
      }
    );










  }

  //Check if the email can be used for register

}

const singleton = new ApiService();
export default singleton;
