/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import useAxios from "../../../../hooks/useAxios";
import { FaTicketAlt, FaCopy } from "react-icons/fa";
import { toast } from "react-hot-toast";

const Coupons = () => {
  const [coupons, setCoupons] = useState([]);
  const axios = useAxios();

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const res = await axios.get("/coupons");
        const now = new Date();
        const activeCoupons = res.data.filter(coupon => new Date(coupon.expiryDate) >= now);
        setCoupons(activeCoupons);
      } catch (error) {
        console.error("Error fetching coupons", error);
      }
    };

    fetchCoupons();
  }, []);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`Copied "${code}" to clipboard!`);
  };

  if (coupons.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center flex items-center justify-center gap-2 mb-10">
        <FaTicketAlt className="text-blue-600 text-3xl" />
        Active Coupons
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {coupons.map(coupon => (
          <div
            key={coupon._id}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow hover:shadow-md transition-all duration-300 p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                {coupon.title || "Discount Offer"}
              </h3>
              <span className="text-sm text-gray-500">
                Expires: {new Date(coupon.expiryDate).toLocaleDateString()}
              </span>
            </div>

            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {coupon.description}
            </p>

            <div className="mt-auto">
              <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-800 border border-blue-200 dark:border-blue-600 rounded-lg px-4 py-2 mb-4">
                <span className="font-mono font-bold text-blue-700 dark:text-blue-100 text-lg tracking-widest">
                  {coupon.couponCode}
                </span>
                <button
                  onClick={() => copyCode(coupon.couponCode)}
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-300 dark:hover:text-white transition"
                  title="Copy Code"
                >
                  <FaCopy />
                </button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Get <span className="font-semibold text-green-600">{coupon.discountAmount}%</span> off
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Coupons;
