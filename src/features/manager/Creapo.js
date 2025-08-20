import React, { useState, useEffect } from "react";
import axios from "axios";

const Creapo = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const id = localStorage.getItem("profileId");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // http://localhost:8080/manager/profile/${id}
        const res = await axios.get(`/manager/profile/${id}`);
        setProducts(res.data.products || []);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-12 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-10 text-center">Your Products</h1>

        {loading ? (
          <p className="text-center text-gray-400 animate-pulse">
            Loading products...
          </p>
        ) : products.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <div
                key={product._id}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
                className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 p-6 flex flex-col items-center hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 animate-fadeInUp"
              >
                <img
                  src={product.thumbnail || "https://via.placeholder.com/150"}
                  alt={product.name}
                  className="w-32 h-32 object-cover rounded-full border-4 border-gray-800 shadow-md mb-4 hover:scale-105 transition-transform duration-300"
                />
                <h2 className="text-lg font-semibold text-white">{product.name}</h2>
                <p className="text-gray-400 text-sm mt-1">${product.price}</p>
                <p className="text-gray-500 text-center text-sm mt-2 line-clamp-3">
                  {product.description}
                </p>
                <div className="flex justify-center gap-3 mt-4">
                  <button className="bg-yellow-500 text-black font-medium px-3 py-1 rounded hover:bg-yellow-400 transition-all duration-300">
                    Edit
                  </button>
                  <button className="bg-red-500 text-white font-medium px-3 py-1 rounded hover:bg-red-400 transition-all duration-300">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No products found.</p>
        )}
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Creapo;
