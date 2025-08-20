import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Switch } from "@headlessui/react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import {
  makeChangeVendorStatusAsync,
  toggleVendorStatusAsync,
} from "../vendor/vendorSlice";

export default function VendorManager() {
  const [vendors, setVendors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const profileId = localStorage.getItem("profileId");
        if (!profileId) {
          toast.error("No profile ID found in localStorage!", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
          setLoading(false);
          return;
        }

        const res = await fetch(
          // http://localhost:8080/manager/profile/${profileId}
          `/manager/profile/${profileId}`
        );
        if (!res.ok) throw new Error("Failed to fetch profile");

        const data = await res.json();

        if (Array.isArray(data.vendors)) {
          const sorted = [...data.vendors].sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          setVendors(sorted);
        } else {
          setVendors([]);
        }
      } catch (error) {
        console.error("Error fetching vendors:", error);
        toast.error("Failed to load vendors", {
          position: "top-right",
          autoClose: 3000,
          theme: "dark",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  const handleToggle = (vendorId, newStatus) => {
    // Optimistic UI update
    setVendors((prev) =>
      prev.map((vendor) =>
        vendor._id === vendorId ? { ...vendor, inactive: newStatus } : vendor
      )
    );

    const influencerId = localStorage.getItem("profileId");

    // Dispatch Redux async thunk with payload as an object
    console.log(vendorId,influencerId)
    dispatch(makeChangeVendorStatusAsync({ vendorId, influencerId }))
      .unwrap()
      .then(() => {
        toast.info(`Vendor status changed to: ${newStatus}`, {
          position: "top-right",
          autoClose: 2000,
          theme: "dark",
        });
      })
      .catch((error) => {
        console.error("Failed to toggle vendor status:", error);

        // Rollback optimistic update on error
        setVendors((prev) =>
          prev.map((vendor) =>
            vendor._id === vendorId
              ? { ...vendor, inactive: !newStatus }
              : vendor
          )
        );

        toast.error("Failed to update vendor status!", {
          position: "top-right",
          autoClose: 3000,
          theme: "dark",
        });
      });
  };

//  const handleToggle = async (vendorId, newStatus) => {
//   const pid = localStorage.getItem("profileId");
//   console.log("PID from localStorage:", pid);
//   console.log("Vendor ID:", vendorId);

//   if (!pid) {
//     toast.error("Influencer ID not found in localStorage!");
//     return;
//   }

//   // Optimistic UI update
//   setVendors(prev =>
//     prev.map(vendor =>
//       vendor._id === vendorId ? { ...vendor, inactive: newStatus } : vendor
//     )
//   );


//   try {
//     await dispatch(makeChangeVendorStatusAsync({ vendorId, pid })).unwrap();
//     toast.info(`Vendor status changed to: ${newStatus}`, {
//       position: "top-right",
//       autoClose: 2000,
//       theme: "dark",
//     });
//   } catch (error) {
//     console.error("Failed to toggle vendor status:", error);
//     toast.error("Failed to update vendor status!", {
//       position: "top-right",
//       autoClose: 3000,
//       theme: "dark",
//     });
//   }
// };


  const filtered = vendors.filter((v) =>
    v.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-[#091328] min-h-screen p-6">
      <ToastContainer />
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500">
          Vendor Management
        </h1>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="🔍 Search vendors..."
            className="w-full max-w-md px-5 py-3 rounded-xl bg-[#2b3243]/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:shadow-lg backdrop-blur-lg transition-all duration-300"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="text-gray-400">Loading vendors...</p>
        ) : filtered.length === 0 ? (
          <p className="text-gray-400">No vendors found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filtered.map((vendor, index) => (
                <motion.div
                  key={vendor._id || index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 120,
                  }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0px 8px 30px rgba(168,85,247,0.5)",
                  }}
                  className="bg-[#2b3243]/80 border border-purple-500/50 backdrop-blur-xl rounded-2xl p-6 flex flex-col justify-between shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={vendor.photo}
                      alt={vendor.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400"
                    />
                    <div>
                      <h2 className="text-xl font-bold text-white">
                        {vendor.name}
                      </h2>
                      <p className="text-gray-400 text-sm">{vendor.email}</p>
                    </div>
                  </div>

                  <p className="text-gray-300 mt-4 text-sm">
                    📍 {vendor.city ? `${vendor.city}, ` : ""}
                    {vendor.state}, {vendor.country}
                  </p>

                  <div className="mt-6 flex items-center justify-between">
                    <span
                      className={`text-sm font-medium ${
                        vendor.inactive === "active"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {vendor.inactive === "active" ? "Active" : "Inactive"}
                    </span>
                    <Switch
                      checked={vendor.inactive === "active"}
                      onChange={() =>
                        handleToggle(
                          vendor._id,
                          vendor.inactive === "inactive" ? "active" : "inactive"
                        )
                      }
                      className={`${
                        vendor.inactive === "active"
                          ? "bg-gradient-to-r from-green-400 to-green-500 shadow-green-500/50"
                          : "bg-gradient-to-r from-gray-500 to-gray-600"
                      } relative inline-flex h-7 w-14 items-center rounded-full transition-all duration-300 shadow-inner`}
                    >
                      <span
                        className={`${
                          vendor.inactive === "active"
                            ? "translate-x-8"
                            : "translate-x-1"
                        } inline-block h-5 w-5 transform bg-white rounded-full transition-transform duration-300 shadow`}
                      />
                    </Switch>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
