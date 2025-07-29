import { useEffect, useState } from "react";
import axios from "axios";

const useCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/coupons")
      .then(res => {
        setCoupons(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load coupons", err);
        setLoading(false);
      });
  }, []);

  return [coupons, loading];
};

export default useCoupons;
