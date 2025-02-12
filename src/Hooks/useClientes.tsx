import { useEffect, useState, useCallback } from "react";
import ClienteService from "@/src/services/Clientes.service";
import { CompanyData } from "../Interfaces/ClientInterface";

export const useClientes = () => {
  const [clientes, setClientes] = useState<CompanyData[]>([]);
  const [loading,setLoading]=useState<boolean>(false)

  // Define the function to fetch the clients using useCallback
  const getClientes = useCallback(async () => {
    setLoading(true)
    try {
      const response = await ClienteService.getCLiente();
      const fetchedClientes = response?.data?.data; // Assuming `data.data` holds the array

      if (fetchedClientes) {
        setClientes(fetchedClientes as CompanyData[]);
        setLoading(false)
      }
    } catch (error) {
      console.error("Error fetching clients:", error);
      setLoading(false)
    }
  }, []); // Empty dependency array ensures that getClientes is memoized

  // useEffect is triggered after the component mounts, and it calls getClientes
  useEffect(() => {
    getClientes(); // Trigger fetching clients when the component mounts
  }, [getClientes]); // Dependency on getClientes to ensure re-run when the function changes (though memoized here)

  return { getClientes, clientes,loading };
};
