import { useForm } from "react-hook-form";
import { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../../contexts/AuthContext/AuthContext";

const Register = () => {
  const { createUser, updateUserProfile, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const { email, password, name } = data;
    const photo = data.photo[0];

    createUser(email, password)
      .then(() => {
        updateUserProfile(name, photo)
          .then(() => {
            reset();
            navigate("/");
          });
      });
  };

  const handleGoogleLogin = () => {
    googleLogin().then(() => navigate("/"));
  };

  return (
    <div className="flex justify-center items-center min-h-screen px-4">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center mb-4">Create Account</h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {/* Name */}
            <div>
              <label className="label">Your Name</label>
              <input
                type="text"
                {...register("name", { required: true })}
                className="input input-bordered w-full"
                placeholder="Your Name"
              />
              {errors.name && <p className="text-red-500">Name is required</p>}
            </div>

            {/* Profile Picture */}
            <div>
              <label className="label">Profile Picture</label>
              <input
                type="file"
                {...register("photo")}
                className="file-input file-input-bordered w-full"
              />
            </div>

            {/* Email */}
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                {...register("email", { required: true })}
                className="input input-bordered w-full"
                placeholder="Email"
              />
              {errors.email && <p className="text-red-500">Email is required</p>}
            </div>

            {/* Password */}
            <div>
              <label className="label">Password</label>
              <input
                type="password"
                {...register("password", { required: true, minLength: 6 })}
                className="input input-bordered w-full"
                placeholder="Password"
              />
              {errors.password?.type === "required" && (
                <p className="text-red-500">Password is required</p>
              )}
              {errors.password?.type === "minLength" && (
                <p className="text-red-500">Password must be 6 characters or longer</p>
              )}
            </div>

            <div className="text-sm text-right">
              <a className="link link-hover">Forgot password?</a>
            </div>

            <button className="btn btn-primary w-full text-black">Register</button>
          </form>

          <div className="divider">OR</div>

          <button onClick={handleGoogleLogin} className="btn btn-outline w-full">
            Continue with Google
          </button>

          <p className="mt-4 text-center">
            Already have an account?{" "}
            <Link to="/login" className="link link-primary">
              Login
            </Link>
          </p>
          <p className="text-center">
            <Link to="/" className="btn btn-link text-xs mt-1">
              ⬅ Back to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
