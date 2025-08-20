import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Influencer() {
  const [searchTerm, setSearchTerm] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        // "http://localhost:8080/manager/profiles
        const res = await fetch("/manager/profiles");
        const json = await res.json();
        if (json.success && Array.isArray(json.profiles)) {
          setProfiles(json.profiles);
        } else {
          setProfiles([]);
        }
      } catch (err) {
        console.error("Error fetching profiles:", err);
        setProfiles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

  const filteredInfluencers = profiles.filter((inf) => {
    const term = searchTerm.toLowerCase();
    return (
      inf.username?.toLowerCase().includes(term) ||
      inf.country?.toLowerCase().includes(term) ||
      inf.state?.toLowerCase().includes(term) ||
      inf.city?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-12 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-6 text-center">Influencer Directory</h1>

        {/* Search */}
        <div className="mb-10 flex justify-center">
          <input
            type="text"
            placeholder="Search by username or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-xl px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Loading */}
        {loading && <p className="text-center text-gray-400">Loading profiles...</p>}

        {/* Influencer Cards */}
        {!loading && filteredInfluencers.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredInfluencers.map((inf) => (
              <div
                key={inf._id || inf.username}
                className="bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-gray-800 cursor-pointer p-6 flex flex-col items-center"
                onClick={() => navigate(`/influencer/${inf._id}`)}
              >
                {/* Circular Profile Image */}
                <img
                  src={inf.photo}
                  alt={inf.username}
                  className="w-32 h-32 rounded-full object-cover object-center border-4 border-gray-800 shadow-md"
                />

                {/* Info */}
                <h2 className="text-lg font-semibold text-white mt-4">{inf.username}</h2>
                <p className="text-gray-400 text-sm mt-1 text-center line-clamp-2">
                  {inf.about || "No description"}
                </p>
                <div className="mt-4 text-xs text-gray-400 text-center space-y-1">
                  <p>
                    {inf.city}, {inf.state}
                  </p>
                  <p>{inf.country}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !loading && <p className="text-center text-gray-400">No influencers found.</p>
        )}
      </div>
    </div>
  );
}
