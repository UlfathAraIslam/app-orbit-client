import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AddProduct = () => {
  const { register, handleSubmit } = useForm();
  const { user } = useAuth();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

 const onSubmit = async (data) => {
  const product = {
    ...data,
    ownerName: user.displayName,
    ownerEmail: user.email,
    ownerImage: user.photoURL,
    createdAt: new Date(),
    status: "pending",
  };

  try {
    const res = await axiosSecure.post("/products", product);

    if (res.data?.insertedId) {
      Swal.fire({
        icon: "success",
        title: "Product Added!",
        text: "Your product has been submitted and is pending approval.",
        confirmButtonText: "OK",
      }).then(() => {
        navigate("/dashboard/my-products");
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "Could not submit your product. Please try again.",
      });
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: error.message || "Something went wrong.",
    });
  }
};


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl mx-auto p-6 rounded shadow space-y-4">
      <input {...register("name", { required: true })} placeholder="Product Name" className="input input-bordered w-full" />
      <input {...register("image", { required: true })} placeholder="Image URL" className="input input-bordered w-full" />
      <textarea {...register("description", { required: true })} placeholder="Description" className="textarea textarea-bordered w-full"></textarea>
      <input value={user.displayName} readOnly className="input input-bordered w-full" />
      <input value={user.email} readOnly className="input input-bordered w-full" />
      <input {...register("tags")} placeholder="Comma separated tags" className="input input-bordered w-full" />
      <input {...register("externalLink")} placeholder="External Link (optional)" className="input input-bordered w-full" />
      <button type="submit" className="btn btn-primary w-full">Submit</button>
    </form>
  );
};

export default AddProduct;
