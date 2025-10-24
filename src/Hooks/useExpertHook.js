import axios from "axios";
import { useEffect, useState } from "react";

const useExpertHook = () => {
  const [expert, setExpert] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchExpert = async () => {
      try {
        setLoading(true);
        const result = await axios.get("../vetJson.json");
        setExpert(result.data.record);
      } catch (error) {
        console.log(error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchExpert();
  }, []);
  return { expert, error, loading };
};

export default useExpertHook;
