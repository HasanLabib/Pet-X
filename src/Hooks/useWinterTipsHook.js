import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";
const useWinterTipsHook = () => {
  const [winterTips, setWinterTips] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchWinterTips = async () => {
      try {
        setLoading(true);
        const result = await axios.get("../winterTips.json");
        setWinterTips(result.data.record);
      } catch (error) {
        console.log(error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchWinterTips();
  }, []);
  return { winterTips, error, loading };
};

export default useWinterTipsHook;
