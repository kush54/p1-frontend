import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { AddProfileAsync, UpdateProfileAsync } from "./managerSlice";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Load stored values
  const storedValues = localStorage.getItem("profileFormData");
  const defaultValues = storedValues ? JSON.parse(storedValues) : {};

  // Detect update mode
  const storedProfileId = localStorage.getItem("profileId");
  const [isUpdateMode, setIsUpdateMode] = useState(!!storedProfileId);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({ defaultValues });

  // Fill form from stored values on mount
  useEffect(() => {
    if (defaultValues) {
      Object.entries(defaultValues).forEach(([key, value]) => {
        setValue(key, value);
      });
    }
  }, [setValue]);

  // 🔹 Save form data to localStorage on every change
  useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem("profileFormData", JSON.stringify(value));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const onSubmit = (data) => {
    if (isUpdateMode) {
      const profileId = localStorage.getItem("profileId");
      if (profileId) {
        dispatch(UpdateProfileAsync({ id: profileId, ...data }))
          .unwrap()
          .then((updated) => {
            if (updated) {
              console.log("Profile updated:", updated);
              localStorage.setItem(
                "profileFormData",
                JSON.stringify(updated)
              );
              // Make sure we still have the ID saved
              if (updated._id) {
                localStorage.setItem("profileId", updated._id);
              }
            }
          })
          .catch((err) => console.error("Update failed:", err));
      }
    } else {
      dispatch(AddProfileAsync(data))
        .unwrap()
        .then((created) => {
          if (created && created._id) {
            localStorage.setItem("profileId", created._id);
            localStorage.setItem("profileFormData", JSON.stringify(created));
            setIsUpdateMode(true);
          }
        })
        .catch((err) => console.error("Creation failed:", err));
    }

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-12 font-sans">
      <div className="max-w-3xl mx-auto bg-gray-900 p-10 rounded-xl shadow-xl">
        <h2 className="text-3xl font-bold mb-2">Profile</h2>
        <p className="mb-8 text-gray-400">
          This information will be displayed publicly so be careful what you share.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              {...register("username", { required: "Username is required" })}
              placeholder="workcation.com/yourname"
              className="w-full px-4 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium mb-1">About</label>
            <textarea
              rows="4"
              {...register("about")}
              placeholder="Write a few sentences about yourself."
              className="w-full px-4 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>
          </div>

          {/* Photo */}
          <div>
            <label className="block text-sm font-medium mb-1">Photo URL</label>
            <input
              type="text"
              {...register("photo", { required: "Photo URL is required" })}
              placeholder="https://example.com/photo.jpg"
              className="w-full px-4 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.photo && (
              <p className="text-red-500 text-sm mt-1">
                {errors.photo.message}
              </p>
            )}
          </div>

          {/* Country */}
          <div>
            <label className="block text-sm font-medium mb-1">Country</label>
            <select
              {...register("country", { required: "Country is required" })}
              className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select a country</option>
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
            </select>
            {errors.country && (
              <p className="text-red-500 text-sm mt-1">
                {errors.country.message}
              </p>
            )}
          </div>

          {/* State */}
          <div>
            <label className="block text-sm font-medium mb-1">State</label>
            <select
              {...register("state", { required: "State is required" })}
              className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select a state</option>
              <option value="Delhi">Delhi</option>
              <option value="California">California</option>
              <option value="New York">New York</option>
              <option value="Victoria">Victoria</option>
            </select>
            {errors.state && (
              <p className="text-red-500 text-sm mt-1">
                {errors.state.message}
              </p>
            )}
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <select
              {...register("city", { required: "City is required" })}
              className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select a city</option>
              <option value="New Delhi">New Delhi</option>
              <option value="San Francisco">San Francisco</option>
              <option value="London">London</option>
              <option value="Melbourne">Melbourne</option>
            </select>
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "Invalid email format",
                },
              })}
              className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 transition-all text-white font-semibold rounded-md shadow-md"
            >
              {isUpdateMode ? "Update Profile" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
