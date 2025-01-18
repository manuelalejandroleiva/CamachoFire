import * as SecureStore from 'expo-secure-store';
import { TokenData } from '../Interfaces/AuthInterfaces';
// import { TOkenData } from '../interfaces/AuthInterfaces';
// import axios from 'axios';

class TokenService {
  async getFullToken(): Promise<TokenData | null> {
    const tokenObject = await SecureStore.getItemAsync('user');
    if (tokenObject) {
      const tokenString: any = JSON.parse(tokenObject);
      return tokenString || null;
    }
    return null;
  }

  async updateLocalAccessToken(token: TokenData): Promise<void> {
    await SecureStore.setItemAsync('user', JSON.stringify(token));
  }

  async setToken(user: TokenData): Promise<void> {
    const tokenObject = await SecureStore.getItemAsync('user');
    const tokenString: TokenData = tokenObject ? { ...JSON.parse(tokenObject), ...user } : user;
    await SecureStore.setItemAsync('user', JSON.stringify(tokenString));
    
  }
  

  async removeToken(): Promise<void> {
    await SecureStore.deleteItemAsync('user');
  }
}

const singleton = new TokenService();
export default singleton