import axios from "axios";
import { useEffect, useState } from "react";

const useServiceHook = () => {
  const [service, setService] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchService = async () => {
      
      try {
        setLoading(true);
        const result = await axios.get(
          "https://api.jsonbin.io/v3/b/68f8aee5ae596e708f23a6a1"
        );
        setService(result.data.record);
      } catch (error) {
        console.log(error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, []);
  return { service, error, loading };
};

export default useServiceHook;
