import { useState, useEffect } from "react";
import axios from "axios";

function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  async function fetchData() {
   try { const response = await axios.get(url);
    
    setData(response.data);
   }
    catch (err) {
    if (err.response?.status === 404) {
    setError("The requested API endpoint was not found. Please check the URL.");
  } else {
    setError(err.message);
  }
}
    finally {
      setLoading(false);
    }

  }

  fetchData();
}, [url]);

return { data, loading, error };
}
export default useFetch;