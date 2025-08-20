import { useState } from "react";

export default function Profiles({ influencers }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredInfluencers = influencers.filter((inf) => {
    const term = searchTerm.toLowerCase();
    return (
      inf.username.toLowerCase().includes(term) ||
      inf.country.toLowerCase().includes(term) ||
      inf.state.toLowerCase().includes(term) ||
      inf.city.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-12 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-6 text-center">Influencer Directory</h1>

        {/* Search bar */}
        <div className="mb-10 flex justify-center">
          <input
            type="text"
            placeholder="Search by username or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-xl px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Grid */}
        {filteredInfluencers.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredInfluencers.map((inf) => (
              <div
                key={inf._id || inf.username}
                className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Photo */}
                <img
                  src={inf.photo}
                  alt={inf.username}
                  className="w-full h-48 object-cover"
                />

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-xl font-bold">{inf.username}</h2>
                  <p className="text-gray-400 text-sm mt-1 line-clamp-3">
                    {inf.about || "No description provided."}
                  </p>

                  {/* Location */}
                  <div className="mt-4 text-sm text-gray-300">
                    <p>
                      {inf.city}, {inf.state}
                    </p>
                    <p>{inf.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400">No influencers found.</p>
        )}
      </div>
    </div>
  );
}
