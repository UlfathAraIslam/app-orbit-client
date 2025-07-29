import React, { useState, useEffect } from "react";

const CouponForm = ({ onSubmit, onCancel, initialData }) => {
  const [couponCode, setCouponCode] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [description, setDescription] = useState("");
  const [discountAmount, setDiscountAmount] = useState("");

  useEffect(() => {
    if (initialData) {
      setCouponCode(initialData.couponCode || "");
      setExpiryDate(initialData.expiryDate ? initialData.expiryDate.split('T')[0] : "");
      setDescription(initialData.description || "");
      setDiscountAmount(initialData.discountAmount || "");
    } else {
      setCouponCode("");
      setExpiryDate("");
      setDescription("");
      setDiscountAmount("");
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      couponCode,
      expiryDate,
      description,
      discountAmount: Number(discountAmount),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded">
      <div>
        <label>Coupon Code</label>
        <input
          type="text"
          value={couponCode}
          onChange={e => setCouponCode(e.target.value)}
          required
          className="input input-bordered w-full"
        />
      </div>
      <div>
        <label>Expiry Date</label>
        <input
          type="date"
          value={expiryDate}
          onChange={e => setExpiryDate(e.target.value)}
          required
          className="input input-bordered w-full"
        />
      </div>
      <div>
        <label>Description</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="textarea textarea-bordered w-full"
          required
        />
      </div>
      <div>
        <label>Discount Amount (%)</label>
        <input
          type="number"
          value={discountAmount}
          onChange={e => setDiscountAmount(e.target.value)}
          min={0}
          max={100}
          required
          className="input input-bordered w-full"
        />
      </div>
      <div className="flex space-x-2">
        <button type="submit" className="btn btn-primary">Save</button>
        <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>
      </div>
    </form>
  );
};

export default CouponForm;
