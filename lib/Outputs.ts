export const convertToISO = (dateString:string) => {
    const date = new Date(dateString.replace(/\//g, '-')); // Replace '/' with '-' and create a new Date object
    const isoString = date.toISOString(); // Convert to ISO string
    return isoString;
}



 export const checkInternetConnection = async (): Promise<boolean> => {
    try {
      const response = await fetch("https://www.google.com", { method: "HEAD", mode: "no-cors" });
      return true; // Si la petición se completa, hay conexión
    } catch (error) {
      return false; // Si falla, no hay conexión
    }
  };