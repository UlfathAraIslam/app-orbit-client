/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import CouponForm from "./CouponForm";
import CouponsList from "./CouponsList";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const ManageCoupons = () => {
  const axiosSecure = useAxiosSecure();
  const [coupons, setCoupons] = useState([]);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch coupons on mount
  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      const res = await axiosSecure.get("/coupons");
      setCoupons(res.data);
    } catch (err) {
      console.error("Failed to load coupons", err);
    }
  };

  const handleAddClick = () => {
    setEditingCoupon(null);
    setShowForm(true);
  };

  const handleEdit = (coupon) => {
    setEditingCoupon(coupon);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this coupon?")) return;
    try {
      await axiosSecure.delete(`/coupons/${id}`);
      setCoupons(coupons.filter(c => c._id !== id));
    } catch (err) {
      console.error("Failed to delete coupon", err);
    }
  };

  const handleFormSubmit = async (couponData) => {
    try {
      if (editingCoupon) {
        // Update existing coupon
        await axiosSecure.patch(`/coupons/${editingCoupon._id}`, couponData);
        setCoupons(coupons.map(c => (c._id === editingCoupon._id ? { ...c, ...couponData } : c)));
      } else {
        // Add new coupon
        const res = await axiosSecure.post("/coupons", couponData);
        setCoupons([...coupons, { _id: res.data.insertedId, ...couponData }]);
      }
      setShowForm(false);
      setEditingCoupon(null);
    } catch (err) {
      console.error("Failed to save coupon", err);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCoupon(null);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Coupons</h1>
      {!showForm && (
        <button onClick={handleAddClick} className="btn btn-primary mb-6">
          Add Coupon
        </button>
      )}
      {showForm && (
        <CouponForm
          initialData={editingCoupon}
          onSubmit={handleFormSubmit}
          onCancel={handleCancel}
        />
      )}
      <CouponsList coupons={coupons} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default ManageCoupons;
