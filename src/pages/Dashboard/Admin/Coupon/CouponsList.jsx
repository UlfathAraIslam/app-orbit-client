import React from "react";

const CouponsList = ({ coupons, onEdit, onDelete }) => {
  if (!coupons.length) return <p>No coupons found.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="table w-full">
        <thead>
          <tr>
            <th>Coupon Code</th>
            <th>Expiry Date</th>
            <th>Description</th>
            <th>Discount %</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {coupons.map(coupon => (
            <tr key={coupon._id}>
              <td>{coupon.couponCode}</td>
              <td>{new Date(coupon.expiryDate).toLocaleDateString()}</td>
              <td>{coupon.description}</td>
              <td>{coupon.discountAmount}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning mr-2"
                  onClick={() => onEdit(coupon)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-error"
                  onClick={() => onDelete(coupon._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CouponsList;
