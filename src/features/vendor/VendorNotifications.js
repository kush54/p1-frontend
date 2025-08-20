// src/pages/VendorNotifications.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import { Bell, MessageCircle } from "lucide-react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
// http://localhost:8080
const socket = io("/"); 

const VendorNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const vendorId = localStorage.getItem("vendorId");

  useEffect(() => {
    if (!vendorId) return;

    const fetchNotifications = async () => {
      try {
        const res = await axios.get(
          // http://localhost:8080/chat/notifications/${vendorId}
          `/chat/notifications/${vendorId}`
        );
        setNotifications(res.data);
      } catch (err) {
        console.error("Error fetching notifications:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
    socket.emit("joinVendor", vendorId);

    socket.on("newNotification", (data) => {
      setNotifications((prev) => {
        const exists = prev.find((n) => n.customerId === data.customerId);
        if (exists) return prev;
        return [...prev, data];
      });
    });

    socket.on("updateNotification", (data) => {
      setNotifications((prev) =>
        prev.map((n) =>
          n.customerId === data.customerId
            ? {
                ...n,
                lastMessage: data.lastMessage,
                unreadCount: data.unreadCount,
              }
            : n
        )
      );
    });

    return () => {
      socket.off("newNotification");
      socket.off("updateNotification");
    };
  }, [vendorId]);

  const totalUnread = notifications.reduce((sum, n) => sum + n.unreadCount, 0);

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-indigo-100 via-gray-600 to-pink-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-indigo-800">
          <Bell className="text-yellow-400 animate-bounce" />
          Notifications
        </h2>
        <span className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white text-sm px-4 py-1 rounded-full shadow-lg">
          {totalUnread} Unread
        </span>
      </div>

      {/* Loading */}
      {loading ? (
        <p className="text-gray-500">Loading notifications...</p>
      ) : (
        <div className="space-y-4">
          {notifications.length === 0 ? (
            <p className="text-gray-500 text-center py-10">No new notifications</p>
          ) : (
            <AnimatePresence>
              {notifications.map((n) => (
                <motion.div
                  key={n.customerId}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, type: "spring", stiffness: 120 }}
                  className="flex items-center justify-between bg-white/90 backdrop-blur-md shadow-md rounded-2xl p-5 hover:shadow-xl hover:scale-[1.03] transition-transform duration-300"
                >
                  {/* Customer Info */}
                  <div>
                    <p className="font-semibold text-indigo-700">Customer: {n.customerId}</p>
                    <p className="text-gray-600 text-sm truncate w-60">{n.lastMessage}</p>
                    {n.unreadCount > 0 && (
                      <span className="inline-block mt-1 text-xs text-pink-500 font-semibold animate-pulse">
                        {n.unreadCount} unread
                      </span>
                    )}
                  </div>

                  {/* Action */}
                  <button
                    onClick={() => navigate(`/chat/${n.customerId}/${vendorId}`)}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-white px-5 py-2 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-200"
                  >
                    <MessageCircle size={18} />
                    Message
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      )}
    </div>
  );
};

export default VendorNotifications;
