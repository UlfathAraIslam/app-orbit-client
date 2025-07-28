import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import useAuth from "../../../hooks/useAuth";

const Register = () => {
  const { createUser, updateUserProfile } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const { name, email, password, photoURL } = data;

    createUser(email, password)
      .then(() => {
        updateUserProfile(name, photoURL)
          .then(() => {
            reset();
            Swal.fire("Success", "Registration complete", "success");
            navigate("/");
          })
          .catch((err) => {
            console.error("Profile update failed:", err.message);
            Swal.fire("Error", err.message, "error");
          });
      })
      .catch((err) => {
        console.error("Registration failed:", err.message);
        Swal.fire("Error", err.message, "error");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 py-10">
      <div className="w-full max-w-md shadow-2xl bg-base-100 rounded-xl p-8">
        <h2 className="text-3xl font-bold text-center mb-4">Register</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            {...register("name", { required: true })}
            className="input input-bordered w-full"
          />
          {errors.name && <p className="text-red-500 text-sm">Name is required</p>}

          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: true })}
            className="input input-bordered w-full"
          />
          {errors.email && <p className="text-red-500 text-sm">Email is required</p>}

          <input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: true,
              minLength: 6,
            })}
            className="input input-bordered w-full"
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

          <input
            type="text"
            placeholder="Photo URL"
            {...register("photoURL", { required: true })}
            className="input input-bordered w-full"
          />
          {errors.photoURL && <p className="text-red-500 text-sm">Photo URL is required</p>}

          <button className="btn btn-primary w-full mt-4">Register</button>
        </form>
        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
