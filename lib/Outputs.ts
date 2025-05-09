import NetInfo from "@react-native-community/netinfo";

export const convertToISO = (dateString: string) => {
  const date = new Date(dateString.replace(/\//g, '-')); // Replace '/' with '-' and create a new Date object
  const isoString = date.toISOString(); // Convert to ISO string
  return isoString;
}



export const checkInternetConnection = async (): Promise<boolean> => {
  const state = await NetInfo.fetch();
  return state.isConnected ?? false;
};