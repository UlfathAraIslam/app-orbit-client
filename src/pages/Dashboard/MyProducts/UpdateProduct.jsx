import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const UpdateProduct = () => {
  const { id } = useParams(); // get product ID from URL
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // fetch product data by id
    axiosSecure.get(`/products/${id}`)
      .then(res => {
        if (res.data) {
          reset(res.data); // fill form with product data
          setLoading(false);
        } else {
          Swal.fire("Error", "Product not found", "error");
          navigate("/dashboard/myProduct");
        }
      })
      .catch(() => {
        Swal.fire("Error", "Failed to fetch product", "error");
        navigate("/dashboard/myProduct");
      });
  }, [id, reset, axiosSecure, navigate]);

  const onSubmit = async (data) => {
    try {
      const res = await axiosSecure.patch(`/products/${id}`, data);
      if (res.data.success) {
        Swal.fire("Updated!", "Product updated successfully", "success").then(() => {
          navigate("/dashboard/myProduct");
        });
      }
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      Swal.fire("Error", "Failed to update product", "error");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">Update Product</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          {...register("name", { required: true })}
          placeholder="Product Name"
          className="input input-bordered w-full"
        />
        <input
          {...register("image", { required: true })}
          placeholder="Image URL"
          className="input input-bordered w-full"
        />
        <textarea
          {...register("description", { required: true })}
          placeholder="Description"
          className="textarea textarea-bordered w-full"
        />
        <input
          {...register("tags")}
          placeholder="Comma separated tags"
          className="input input-bordered w-full"
        />
        <input
          {...register("externalLink")}
          placeholder="External Link (optional)"
          className="input input-bordered w-full"
        />
        {/* You can disable updating owner info if you want */}
        <button type="submit" className="btn btn-primary w-full">
          Update Product
        </button>
      </form>
    </div>
  );
};

export default UpdateProduct;
