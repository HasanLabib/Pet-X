import axios from "axios";
import { useEffect, useState } from "react";

const useClientReviewHook = () => {
  const [clientReview, setClientReview] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchClientReview = async () => {
      try {
        setLoading(true);
        const result = await axios.get("../clientReview.json");
        setClientReview(result.data.record);
      } catch (error) {
        console.log(error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchClientReview();
  }, []);
  return { clientReview, error, loading };
};

export default useClientReviewHook;
