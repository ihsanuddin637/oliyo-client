import React from "react";
import { Link, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import { useForm } from "react-hook-form";
import axios from "axios";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const SignUp = () => {
  const { user, setUser, signUpUser, updateUser } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleSignUp = async (data) => {
    const { name, email, password, image } = data;

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/;
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be 6+ characters, include at least 1 number, 1 uppercase, 1 lowercase & 1 special character."
      );
      return;
    }

    const formData = new FormData();
    formData.append("image", image[0]);

    try {
      const imgUpload = await axios.post(
        `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_IMGBB_API_KEY
        }`,
        formData
      );

      const imageURL = imgUpload.data?.data?.display_url;
      const userData = { name, email, image: imageURL, password };
      console.log(userData);

      // Create account
      const result = await signUpUser(email, password);
      if (result?.user) {
        await updateUser({ displayName: name, photoURL: imageURL });

        // Save user in database
        const res = await fetch("http://localhost:3000/users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        });

        const dbRes = await res.json();
        if (dbRes.insertedId) {
          Swal.fire("Account Created!", "Welcome to Oliyo!", "success");
        }

        setUser({ ...user, displayName: name, photoURL: imageURL });
        reset();
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card w-full max-w-lg shrink-0">
          <div className="card-body">
            <form onSubmit={handleSubmit(handleSignUp)} className="fieldset">
              <label className="label">Name</label>
              <input
                type="text"
                className="input input-bordered w-full"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}

              {/* Email */}
              <label className="label mt-2">Email</label>
              <input
                type="email"
                className="input input-bordered w-full"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}

              {/* Image */}
              <label className="label mt-2">Photo</label>
              <input
                type="file"
                className="file-input file-input-bordered w-full"
                {...register("image", { required: "Photo is required" })}
              />
              {errors.image && (
                <p className="text-red-500 text-sm">{errors.image.message}</p>
              )}

              {/* Password */}
              <label className="label mt-2">Password</label>
              <input
                type="password"
                className="input input-bordered w-full"
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/,
                    message:
                      "Password must be 6+ characters, include upper, lower, number, and special character.",
                  },
                })}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
              <button className="btn btn-neutral mt-4">Sign Up</button>
            </form>
            <p>
              Already Have An Account?{" "}
              <Link
                to="/auth/sign-In"
                className="underline text-blue-400 cursor-pointer"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
        <div className="text-center lg:text-left w-5/12">
          <h1 className="text-5xl font-bold">Login now!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
