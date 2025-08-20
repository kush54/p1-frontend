// import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import { selectPos, selectVid } from "../vendor/vendorSlice";
import { useEffect, useState } from "react";

// export default function InfluencerDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const pos = useSelector(selectPos);
// const vid = useSelector(selectVid)
//    console.log(vid)

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const res = await fetch(`http://localhost:8080/manager/profile/${id}`);
//         const json = await res.json();
//         setProfile(json);
//       } catch (err) {
//         console.error("Error fetching profile:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProfile();
//   }, [id]);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 text-lg animate-pulse">
//         Loading profile...
//       </div>
//     );
//   }

//   if (!profile) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-950 text-red-400 text-lg">
//         Profile not found
//       </div>
//     );
//   }
//   console.log("pos",pos)
//   console.log(profile,"profile")
   
  

//   return (
//     <div className="min-h-screen bg-gray-950 text-white px-4 py-12 font-sans">
//       <div className="max-w-6xl mx-auto">
//         {/* Back Button */}
//         <button
//           onClick={() => navigate(-1)}
//           className="mb-8 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-all duration-300 text-sm"
//         >
//           ← Back
//         </button>

//         {/* Profile Info */}
//         <div className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 p-6 flex flex-col md:flex-row items-center md:items-start gap-8 transition-all duration-500 hover:shadow-2xl">
//           <img
//             src={profile.photo || "https://via.placeholder.com/150"}
//             alt={profile.username}
//             className="w-40 h-40 rounded-full object-cover border-4 border-gray-800 shadow-md hover:scale-105 transition-transform duration-300"
//           />
//           <div className="flex-1">
//             <h1 className="text-3xl font-bold">{profile.username}</h1>
//             <p className="text-gray-400 mt-2 max-w-lg leading-relaxed">
//               {profile.about || "No bio available"}
//             </p>
//             <div className="mt-4 space-y-1 text-gray-500 text-sm">
//               <p>
//                 📍 {profile.city}, {profile.state}, {profile.country}
//               </p>
//               <p>📧 {profile.email}</p>
//             </div>

//             {/* Status Message */}
//             {pos === "inactive" && (
//               <p className="mt-4 text-yellow-400 font-semibold">
//                 Request sent
//               </p>
//             )}
//             {pos === "active" && (
//               <p className="mt-4 text-green-400 font-semibold">
//                 Accepted — you are now a vendor of this influencer
//               </p>
//             )}

//             {/* Become a Vendor Button */}
//             {pos == null && (
//               <div className="mt-6">
//                 <button
//                   onClick={() => navigate(`/become-vendor/${profile._id}`)}
//                   className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-lg text-white font-semibold shadow-lg hover:shadow-indigo-500/50 transition-all duration-300"
//                 >
//                   🚀 Become a Vendor
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Products */}
//         <h2 className="text-2xl font-semibold mt-12 mb-6 border-b border-gray-800 pb-2">
//           Products
//         </h2>
//         {profile.products?.length > 0 ? (
//           <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//             {profile.products.map((product) => (
//               <Link
//                 to={`/product/${product._id}/${id}`}
//                 key={product._id}
//                 className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 p-6 flex flex-col items-center hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
//               >
//                 <img
//                   src={product.thumbnail || "https://via.placeholder.com/150"}
//                   alt={product.name}
//                   className="w-32 h-32 object-cover rounded-full border-4 border-gray-800 shadow-md mb-4 hover:scale-105 transition-transform duration-300"
//                 />
//                 <h3 className="text-lg font-semibold text-white">
//                   {product.name}
//                 </h3>
//                 <p className="text-gray-400 text-sm mt-1">${product.price}</p>
//                 <p className="text-gray-500 text-center text-sm mt-2 line-clamp-3">
//                   {product.description}
//                 </p>
//               </Link>
//             ))}
//           </div>
//         ) : (
//           <p className="text-center text-gray-500">No products available</p>
//         )}
//       </div>
//     </div>
//   );
// }


export default function InfluencerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const pos = useSelector(selectPos);
  const vid = localStorage.getItem('vendorId')

  console.log("vid", vid);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // http://localhost:8080/manager/profile/${id}
        const res = await fetch(`/manager/profile/${id}`);
        const json = await res.json();
        setProfile(json);
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 text-lg animate-pulse">
        Loading profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-red-400 text-lg">
        Profile not found
      </div>
    );
  }

  console.log("pos", pos);
  console.log(profile, "profile");

  // ✅ Check if vendor is already in this influencer’s vendor list
  const existingVendor = profile.vendors?.find((v) => v._id === vid);

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-12 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-all duration-300 text-sm"
        >
          ← Back
        </button>

        {/* Profile Info */}
        <div className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 p-6 flex flex-col md:flex-row items-center md:items-start gap-8 transition-all duration-500 hover:shadow-2xl">
          <img
            src={profile.photo || "https://via.placeholder.com/150"}
            alt={profile.username}
            className="w-40 h-40 rounded-full object-cover border-4 border-gray-800 shadow-md hover:scale-105 transition-transform duration-300"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold">{profile.username}</h1>
            <p className="text-gray-400 mt-2 max-w-lg leading-relaxed">
              {profile.about || "No bio available"}
            </p>
            <div className="mt-4 space-y-1 text-gray-500 text-sm">
              <p>
                📍 {profile.city}, {profile.state}, {profile.country}
              </p>
              <p>📧 {profile.email}</p>
            </div>

            {/* ✅ Vendor Status */}
            {existingVendor ? (
              existingVendor.inactive === "inactive" ? (
                <p className="mt-4 text-yellow-400 font-semibold">
                  Request sent
                </p>
              ) : (
                <p className="mt-4 text-green-400 font-semibold">
                  Accepted — you are now a vendor of this influencer
                </p>
              )
            ) : (
              <div className="mt-6">
                <button
                  onClick={() => navigate(`/become-vendor/${profile._id}`)}
                  className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-lg text-white font-semibold shadow-lg hover:shadow-indigo-500/50 transition-all duration-300"
                >
                  🚀 Become a Vendor
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Products */}
        <h2 className="text-2xl font-semibold mt-12 mb-6 border-b border-gray-800 pb-2">
          Products
        </h2>
        {profile.products?.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {profile.products.map((product) => (
              <Link
                to={`/product/${product._id}/${id}`}
                key={product._id}
                className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 p-6 flex flex-col items-center hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
              >
                <img
                  src={product.thumbnail || "https://via.placeholder.com/150"}
                  alt={product.name}
                  className="w-32 h-32 object-cover rounded-full border-4 border-gray-800 shadow-md mb-4 hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-lg font-semibold text-white">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm mt-1">${product.price}</p>
                <p className="text-gray-500 text-center text-sm mt-2 line-clamp-3">
                  {product.description}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No products available</p>
        )}
      </div>
    </div>
  );
}
