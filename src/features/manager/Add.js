import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { AddProductAsync, UpdateProfileAsync } from "./managerSlice";

export default function AddProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
    thumbnail: "",
    photo1: "",
    photo2: "",
  });

 const dispatch = useDispatch()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const id = localStorage.getItem("profileId");
  console.log("formdata",formData)
dispatch(UpdateProfileAsync({
  id,
  product: formData
}));


  toast.success("✅ Product added successfully!", {
    position: "top-right",
    autoClose: 2000,
    theme: "dark",
  });

  setFormData({
    name: "",
    price: "",
    stock: "",
    description: "",
    thumbnail: "",
    photo1: "",
    photo2: "",
  });
};



  return (
    <div className="bg-[#121420] min-h-screen flex items-center justify-center p-6">
      <ToastContainer />
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="bg-[#1f2432]/90 border border-purple-500/40 backdrop-blur-xl p-8 rounded-2xl shadow-lg w-full max-w-lg"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500">
          Add New Product
        </h2>

        {/* Product Name */}
        <div className="mb-4">
          <label className="block text-gray-300 mb-1">Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-[#121420] border border-purple-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            placeholder="Enter product name"
          />
        </div>

        {/* Price */}
        <div className="mb-4">
          <label className="block text-gray-300 mb-1">Price ($)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-[#121420] border border-purple-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            placeholder="Enter price"
          />
        </div>

        {/* Stock */}
        <div className="mb-4">
          <label className="block text-gray-300 mb-1">Stock</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-[#121420] border border-purple-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            placeholder="Enter stock quantity"
          />
        </div>

        {/* Thumbnail */}
        <div className="mb-4">
          <label className="block text-gray-300 mb-1">Thumbnail URL</label>
          <input
            type="url"
            name="thumbnail"
            value={formData.thumbnail}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-[#121420] border border-purple-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            placeholder="Enter thumbnail image link"
          />
        </div>

        {/* Photo 1 */}
        <div className="mb-4">
          <label className="block text-gray-300 mb-1">Additional Photo 1 (optional)</label>
          <input
            type="url"
            name="photo1"
            value={formData.photo1}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-[#121420] border border-purple-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            placeholder="Enter photo 1 image link"
          />
        </div>

        {/* Photo 2 */}
        <div className="mb-4">
          <label className="block text-gray-300 mb-1">Additional Photo 2 (optional)</label>
          <input
            type="url"
            name="photo2"
            value={formData.photo2}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-[#121420] border border-purple-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            placeholder="Enter photo 2 image link"
          />
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
            className="w-full px-4 py-3 rounded-lg bg-[#121420] border border-purple-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition resize-none"
            placeholder="Enter product description"
          ></textarea>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(168,85,247,0.6)" }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-3 rounded-lg text-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transition-all duration-300"
        >
          Add Product
        </motion.button>
      </motion.form>
    </div>
  );
}
