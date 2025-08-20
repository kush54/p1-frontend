import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toggleVendorProductAsync } from "./vendorSlice";
import { useDispatch } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function VendorProducts() {
  const [products, setProducts] = useState([]);
  const [vendorProducts, setVendorProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const profileId = localStorage.getItem("profileId");
  const vendorId = localStorage.getItem("vendorId");
  const [active, setActive] = useState();
  const dispatch = useDispatch();

  // Fetch influencer + vendor data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          // http://localhost:8080/manager/profile/${profileId}
          `/manager/profile/${profileId}`
        );
        const data = await res.json();

        setProducts(data.products || []);
        console.log(data);
        console.log(vendorId)
        const vendor = data.vendors.find((v) => v._id === vendorId);
        console.log(vendor.inactive, vendor.products);
        setActive(vendor.inactive);

        setVendorProducts(vendor.products || []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, [profileId]);

  // Toggle add/remove product
  // const toggleProduct = async (productId) => {
  //   const isSelected = vendorProducts.includes(productId);

  //   // update local state instantly (UI fix)
  //   if (isSelected) {
  //     setVendorProducts(vendorProducts.filter((id) => id !== productId));
  //     toast.error("❌ Product removed from your list");
  //   } else {
  //     setVendorProducts([...vendorProducts, productId]);
  //     toast.success("✅ Product added to your list");
  //   }

  //   // update in backend via redux thunk
  //   dispatch(toggleVendorProductAsync({ profileId, vendorId, productId }));
  // };
  const toggleProduct = (productId) => {
    const isSelected = vendorProducts.includes(productId);

    if (isSelected) {
      // remove product
      setVendorProducts(vendorProducts.filter((id) => id !== productId));
      toast.info("Product removed successfully!");
    } else {
      // add product
      setVendorProducts([...vendorProducts, productId]);
      toast.success("Product added successfully!");
    }

    // call backend
    dispatch(toggleVendorProductAsync({ profileId, vendorId, productId }));
  };

  if (loading)
    return (
      <p className="text-center text-gray-300 text-lg mt-20 animate-pulse">
        Loading products...
      </p>
    );

  console.log(products);
  console.log("profileId", profileId);
  return (
    <>
    {
      active=="active"? 
    <div className="min-h-screen bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#4c1d95] p-10">
      <ToastContainer position="top-right" autoClose={2000} theme="dark" />

      <motion.h1
        className="text-5xl font-extrabold text-center text-white mb-14 drop-shadow-lg"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Select Your Products
      </motion.h1>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {products.map((product, index) => (
          <motion.div
            key={product._id}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-xl p-6 flex flex-col transition-all"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 8px 30px rgba(0,0,0,0.4)",
            }}
          >
            <img
              src={product.thumbnail || "https://via.placeholder.com/300"}
              alt={product.name}
              className="h-52 w-full object-cover rounded-xl mb-4 shadow-md"
            />

            <h2 className="text-xl font-semibold text-white mb-1">
              {product.name}
            </h2>
            <p className="text-gray-300 text-sm line-clamp-2 mb-3">
              {product.about || "No description available"}
            </p>
            <p className="text-pink-300 font-bold text-lg mb-6">
              ₹{product.price || "N/A"}
            </p>

            <motion.button
              onClick={() => toggleProduct(product._id)}
              whileTap={{ scale: 0.9 }}
              className={`mt-auto w-full px-5 py-3 rounded-xl font-medium text-white transition shadow-md ${
                vendorProducts.includes(product._id)
                  ? "bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-700 hover:to-rose-600"
                  : "bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-700 hover:to-purple-600"
              }`}
            >
              {vendorProducts.includes(product._id) ? "Remove" : "Add"}
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </div>:<div className="text-3xl text-red-600 font-bold font-serif">Sorry! You Status is currently inactive</div>
    }
      </>
  );
}
