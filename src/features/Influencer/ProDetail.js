// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { ArrowLeft, ShoppingCart, Store } from "lucide-react";

// export default function ProDetail() {
//   const { id, pid } = useParams();
//   const navigate = useNavigate();

//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [vendors, setVendors] = useState([]);

//   // Filters
//   const [filters, setFilters] = useState({
//     location: "",
//     minPrice: "",
//     maxPrice: "",
//   });

//   const asIdString = (x) => {
//     if (!x) return "";
//     if (typeof x === "string") return x;
//     if (typeof x === "object" && x._id) return String(x._id);
//     return String(x); // ObjectId or number
//   };

//   const vendorHasProduct = (vendor, pid) => {
//     const list = vendor?.products || vendor?.product || []; // handle both keys
//     const pidStr = String(pid);
//     return list.some((p) => asIdString(p) === pidStr);
//   };

//   // Fetch product + vendors from influencer profile
//   useEffect(() => {
//     if (!id || !pid) {
//       console.error("Missing profileId or productId");
//       setLoading(false);
//       return;
//     }

//     // Inside useEffect
//     const fetchData = async () => {
//       try {
//         const res = await fetch(`http://localhost:8080/manager/profile/${id}`);
//         const json = await res.json();

//         // 1) Find product in influencer’s products
//         const allProducts = Array.isArray(json?.products) ? json.products : [];
//         const found = allProducts.find(
//           (p) => asIdString(p?._id || p?.id) === String(pid)
//         );
//         setProduct(found || null);

//         // 2) Get vendors (supports either json.vendors or json.vendor)
//         const vendorsFromProfile = Array.isArray(json?.vendors)
//           ? json.vendors
//           : json?.vendor
//           ? Array.isArray(json.vendor)
//             ? json.vendor
//             : [json.vendor]
//           : [];

//         // 3) Keep only vendors that carry this product
//         const matchingVendors = vendorsFromProfile.filter((v) =>
//           vendorHasProduct(v, pid)
//         );
//         setVendors(matchingVendors);
//       } catch (err) {
//         console.error("Error fetching data:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [pid, id]);

//   // Apply filters on vendors

//   // Helpers

//   const filteredVendors = vendors.filter((vendor) => {
//     const matchLocation = filters.location
//       ? vendor.location?.toLowerCase().includes(filters.location.toLowerCase())
//       : true;
//     const matchMinPrice = filters.minPrice
//       ? vendor.price >= Number(filters.minPrice)
//       : true;
//     const matchMaxPrice = filters.maxPrice
//       ? vendor.price <= Number(filters.maxPrice)
//       : true;
//     return matchLocation && matchMinPrice && matchMaxPrice;
//   });

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 text-lg animate-pulse">
//         Loading product...
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-950 text-red-400 text-lg">
//         Product not found
//       </div>
//     );
//   }
// console.log(product)
//   return (
//     <div className="min-h-screen bg-gray-950 text-white px-4 py-12 font-sans">
//       <div className="max-w-6xl mx-auto">
//         {/* Back Button */}
//         <motion.button
//           onClick={() => navigate(-1)}
//           className="mb-8 flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-all duration-300 text-sm"
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//         >
//           <ArrowLeft size={18} /> Back
//         </motion.button>

//         {/* Product Card */}
//         <motion.div
//           className="bg-gray-900 rounded-xl shadow-2xl border border-gray-800 p-6 flex flex-col md:flex-row gap-8"
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           whileHover={{ scale: 1.01 }}
//         >
//           <motion.img
//             src={product.thumbnail || "https://via.placeholder.com/300"}
//             alt={product.name}
//             className="w-80 h-80 object-cover rounded-lg border-4 border-gray-800 shadow-lg"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           />
//           <div className="flex flex-col justify-center">
//             <motion.h1
//               className="text-4xl font-extrabold tracking-tight"
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.2 }}
//             >
//               {product.name}
//             </motion.h1>
//             <motion.p
//               className="text-indigo-400 mt-2 text-2xl font-semibold"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.3 }}
//             >
//               ${product.price}
//             </motion.p>
//             <motion.p
//               className="text-gray-400 mt-4 leading-relaxed max-w-xl"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.4 }}
//             >
//               {product.description}
//             </motion.p>

//             <motion.div
//               className="mt-6 flex gap-4"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.5 }}
//             >
//               <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-indigo-500/50 flex items-center gap-2">
//                 <ShoppingCart size={18} /> Add to Cart
//               </button>
//               <button className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-semibold transition-all duration-300 shadow-lg">
//                 Buy Now
//               </button>
//             </motion.div>
//           </div>
//         </motion.div>

//         {/* Extra Images */}
//         {(product.photo1 || product.photo2) && (
//           <motion.div
//             className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.6 }}
//           >
//             {product.photo1 && (
//               <motion.img
//                 src={product.photo1}
//                 alt="Extra view"
//                 className="w-full h-64 object-cover rounded-lg shadow-md"
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ duration: 0.3 }}
//               />
//             )}
//             {product.photo2 && (
//               <motion.img
//                 src={product.photo2}
//                 alt="Extra view"
//                 className="w-full h-64 object-cover rounded-lg shadow-md"
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ duration: 0.3 }}
//               />
//             )}
//           </motion.div>
//         )}

//         {/* Vendor List */}
//         <motion.div
//           className="mt-12 bg-gray-900 rounded-xl p-6 border border-gray-800 shadow-lg"
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.7 }}
//         >
//           <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
//             <Store size={22} /> Vendors Selling This Product
//           </h2>

//           {/* Filter Controls */}
//           <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
//             <input
//               type="text"
//               placeholder="Filter by location"
//               value={filters.location}
//               onChange={(e) =>
//                 setFilters({ ...filters, location: e.target.value })
//               }
//               className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-indigo-500"
//             />
//             <input
//               type="number"
//               placeholder="Min Price"
//               value={filters.minPrice}
//               onChange={(e) =>
//                 setFilters({ ...filters, minPrice: e.target.value })
//               }
//               className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-indigo-500"
//             />
//             <input
//               type="number"
//               placeholder="Max Price"
//               value={filters.maxPrice}
//               onChange={(e) =>
//                 setFilters({ ...filters, maxPrice: e.target.value })
//               }
//               className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-indigo-500"
//             />
//           </div>

//           {/* Vendor Cards */}
//           <div className="grid md:grid-cols-3 gap-6">
//             {filteredVendors.length > 0 ? (
//               filteredVendors.map((vendor) => (
//                 <motion.div
//                   key={vendor._id}
//                   className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-indigo-500 transition-all shadow-md hover:shadow-indigo-500/20"
//                   whileHover={{ scale: 1.03 }}
//                 >
//                   <h3 className="text-lg font-semibold">{vendor.name}</h3>
//                   <p className="text-indigo-400 font-bold text-xl mt-1">
//                     ${vendor.price || product.price}
//                   </p>
//                   <p className="text-gray-500 text-sm mt-1">
//                     {vendor.country  || "Unknown"}
//                   </p>

//                   <button className="mt-4 w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white font-semibold transition-all">
//                     View Offer
//                   </button>
//                 </motion.div>
//               ))
//             ) : (
//               <p className="text-gray-500 col-span-3 text-center">
//                 No vendors match the filters
//               </p>
//             )}
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart, Store } from "lucide-react";
import { useSelector } from "react-redux";
import { selectUserInfo } from "../user/userSlice";

/* ---------- helpers ---------- */
const asIdString = (x) => {
  if (!x) return "";
  if (typeof x === "string") return x;
  if (typeof x === "object" && x._id) return String(x._id);
  return String(x);
};

const vendorHasProduct = (vendor, pid) => {
  const list = vendor?.products || vendor?.product || [];
  const pidStr = String(pid);
  return Array.isArray(list) && list.some((p) => asIdString(p) === pidStr);
};

const formatLocation = (v) => {
  const parts = [v?.city, v?.state, v?.country].filter(Boolean);
  return parts.join(", ");
};

const locationString = (v) =>
  `${v?.city || ""} ${v?.state || ""} ${v?.country || ""}`.trim();

/* ---------- component ---------- */
export default function ProDetail() {
  const { id, pid } = useParams();
  const navigate = useNavigate();
  const user = useSelector(selectUserInfo);

  const [product, setProduct] = useState(null);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    location: "",
    minPrice: "",
    maxPrice: "",
  });

  // fetch product + vendors from influencer profile
  useEffect(() => {
    if (!id || !pid) {
      console.error("Missing profileId or productId");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        // http://localhost:8080/manager/profile/${id}
        const res = await fetch(`/manager/profile/${id}`);
        const json = await res.json();

        // product
        const allProducts = Array.isArray(json?.products) ? json.products : [];
        const found = allProducts.find(
          (p) => asIdString(p?._id || p?.id) === String(pid)
        );
        setProduct(found || null);

        // vendors (supports json.vendors or json.vendor)
        const vendorsFromProfile = Array.isArray(json?.vendors)
          ? json.vendors
          : json?.vendor
          ? Array.isArray(json.vendor)
            ? json.vendor
            : [json.vendor]
          : [];

        // only those carrying this product
        const matching = vendorsFromProfile.filter((v) =>
          vendorHasProduct(v, pid)
        );

        setVendors(matching);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, pid]);

  // filter vendors by location & price (price optional if you store one per vendor)
  const filteredVendors = vendors.filter((v) => {
    const matchLocation = filters.location
      ? locationString(v).toLowerCase().includes(filters.location.toLowerCase())
      : true;

    // If your vendors have a per-product price, put it on vendor.price or map it here.
    const price = Number(v?.price ?? 0);
    const matchMin = filters.minPrice
      ? price >= Number(filters.minPrice)
      : true;
    const matchMax = filters.maxPrice
      ? price <= Number(filters.maxPrice)
      : true;

    return matchLocation && matchMin && matchMax;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 text-lg animate-pulse">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-red-400 text-lg">
        Product not found
      </div>
    );
  }

  console.log(vendors);
  console.log(user, "user");
  const handleClick = (vendorId) => {
    navigate(`/chat/${user.id}/${vendorId}`); // open chat page with vendorId

    console.log(vendorId, "vendorId");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-12 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Back */}
        <motion.button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-all duration-300 text-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={18} /> Back
        </motion.button>

        {/* Product Card */}
        <motion.div
          className="bg-gray-900 rounded-xl shadow-2xl border border-gray-800 p-6 flex flex-col md:flex-row gap-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.01 }}
        >
          <motion.img
            src={product.thumbnail || "https://via.placeholder.com/300"}
            alt={product.name}
            className="w-80 h-80 object-cover rounded-lg border-4 border-gray-800 shadow-lg"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <div className="flex flex-col justify-center">
            <motion.h1
              className="text-4xl font-extrabold tracking-tight"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {product.name}
            </motion.h1>
            <motion.p
              className="text-indigo-400 mt-2 text-2xl font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              ₹{product.price}
            </motion.p>
            <motion.p
              className="text-gray-400 mt-4 leading-relaxed max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {product.description}
            </motion.p>

            <motion.div
              className="mt-6 flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-indigo-500/50 flex items-center gap-2">
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-semibold transition-all duration-300 shadow-lg">
                Buy Now
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Extra Images */}
        {(product.photo1 || product.photo2) && (
          <motion.div
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {product.photo1 && (
              <motion.img
                src={product.photo1}
                alt="Extra view"
                className="w-full h-64 object-cover rounded-lg shadow-md"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            )}
            {product.photo2 && (
              <motion.img
                src={product.photo2}
                alt="Extra view"
                className="w-full h-64 object-cover rounded-lg shadow-md"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </motion.div>
        )}

        {/* Vendors */}
        <motion.div
          className="mt-12 bg-gray-900 rounded-xl p-6 border border-gray-800 shadow-lg"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Store size={22} /> Vendors Selling This Product
          </h2>

          {/* Filters */}
          <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Filter by location (City, State, Country)"
              value={filters.location}
              onChange={(e) =>
                setFilters({ ...filters, location: e.target.value })
              }
              className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-indigo-500"
            />
            <input
              type="number"
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={(e) =>
                setFilters({ ...filters, minPrice: e.target.value })
              }
              className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-indigo-500"
            />
            <input
              type="number"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters({ ...filters, maxPrice: e.target.value })
              }
              className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Vendor cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {filteredVendors.length > 0 ? (
              filteredVendors.map((vendor) => (
                 vendor.inactive=="active" &&
                  <motion.div
                  key={vendor._id || vendor.id}
                  className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-indigo-500 transition-all shadow-md hover:shadow-indigo-500/20"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={
                        vendor.photo ||
                        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop"
                      }
                      alt={vendor.name || "Vendor"}
                      className="w-12 h-12 rounded-full object-cover border border-gray-700"
                    />
                    <div>
                      <h3 className="text-lg font-semibold">
                        {vendor.name || "Vendor"}
                      </h3>
                      <p className="text-xs text-gray-400">
                        {formatLocation(vendor) || "Location not provided"}
                      </p>
                    </div>
                  </div>

                  {/* Optional price per vendor if you have it */}
                  {vendor.price != null && (
                    <p className="text-indigo-400 font-bold text-xl mt-1">
                      ₹{vendor.price}
                    </p>
                  )}

                  <button
                    onClick={() => handleClick(vendor._id)}
                    className="mt-4 w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white font-semibold transition-all"
                  >
                    Message
                  </button>
                </motion.div>
                
              ))
            ) : (
              <p className="text-gray-500 col-span-3 text-center">
                No vendors match the filters
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
