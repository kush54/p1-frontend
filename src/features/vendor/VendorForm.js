// src/pages/BecomeVendor.jsx
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { AddVendorAsync } from "./vendorSlice";

export default function BecomeVendor() {
  const { id } = useParams();
  const [influencer, setInfluencer] = useState(null);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    profileName: "",
    email: "",
    secretKey: "",
    photoUrl: "",
    country: "",
    state: "",
    city: "",
  });

  // Fetch influencer details
  useEffect(() => {
    async function fetchInfluencer() {
      try {
        // localStorage
        localStorage.setItem('profileId',id)
        const check = localStorage.getItem("profileId")
        console.log(check)
        // http://localhost:8080/manager/profile/${id}
        const res = await fetch(`/manager/profile/${id}`);
        const data = await res.json();
        setInfluencer(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching influencer:", error);
        setLoading(false);
      }
    }
    fetchInfluencer();
  }, [id]);

  // Fetch countries
  useEffect(() => {
    async function fetchCountries() {
      try {
        const res = await fetch("https://countriesnow.space/api/v0.1/countries/positions");
        const data = await res.json();
        setCountries(data.data.map((c) => c.name));
      } catch (err) {
        console.error("Error fetching countries:", err);
      }
    }
    fetchCountries();
  }, []);

  // Fetch states when country changes
  useEffect(() => {
    if (formData.country) {
      async function fetchStates() {
        try {
          const res = await fetch("https://countriesnow.space/api/v0.1/countries/states", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ country: formData.country }),
          });
          const data = await res.json();
          setStates(data.data.states.map((s) => s.name));
          setCities([]);
          setFormData((prev) => ({ ...prev, state: "", city: "" }));
        } catch (err) {
          console.error("Error fetching states:", err);
        }
      }
      fetchStates();
    }
  }, [formData.country]);

  // Fetch cities when state changes
  useEffect(() => {
    if (formData.state) {
      async function fetchCities() {
        try {
          const res = await fetch("https://countriesnow.space/api/v0.1/countries/state/cities", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              country: formData.country,
              state: formData.state,
            }),
          });
          const data = await res.json();
          setCities(data.data);
          setFormData((prev) => ({ ...prev, city: "" }));
        } catch (err) {
          console.error("Error fetching cities:", err);
        }
      }
      fetchCities();
    }
  }, [formData.state]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
   dispatch(AddVendorAsync({...formData,["id"]:id}))
    toast.success("Vendor application submitted!", {
      position: "top-right",
      autoClose: 3000,
    });
    navigate('/')
  };

  if (loading) {
    return <p className="text-center mt-10 text-gray-600 text-lg">Loading influencer details...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-6">
      <motion.div
        className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl p-8 w-full max-w-lg border border-gray-100"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Influencer Details */}
        <div className="flex items-center gap-4 mb-6 p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl shadow-inner">
          <img
            src={influencer?.photo || "https://via.placeholder.com/80"}
            alt={influencer?.username || "Influencer"}
            className="w-16 h-16 rounded-full object-cover shadow-lg border-2 border-white"
          />
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              You are collaborating with <span className="text-purple-600">{influencer?.username || "Unknown"}</span>
            </h2>
            <p className="text-sm text-gray-600">{influencer?.about || "No bio available"}</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: "profileName", placeholder: "Profile Name", type: "text" },
            { name: "email", placeholder: "Email Address", type: "email" },
            { name: "secretKey", placeholder: "Influencer Secret Key", type: "text" },
            { name: "photoUrl", placeholder: "Profile Photo URL", type: "url" },
          ].map((field) => (
            <motion.input
              key={field.name}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 outline-none transition duration-200 hover:shadow-md"
              required
              whileFocus={{ scale: 1.02 }}
            />
          ))}

          {/* Country */}
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 outline-none transition duration-200 hover:shadow-md"
            required
          >
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* State */}
          {states.length > 0 && (
            <motion.select
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 outline-none"
              required
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <option value="">Select State</option>
              {states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </motion.select>
          )}

          {/* City */}
          {cities.length > 0 && (
            <motion.select
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 outline-none"
              required
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <option value="">Select City</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </motion.select>
          )}

          <motion.button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Submit Application
          </motion.button>
        </form>
      </motion.div>
      <ToastContainer />
    </div>
  );
}
