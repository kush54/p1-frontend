import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { io } from "socket.io-client";
import { motion, AnimatePresence } from "framer-motion";
// http://localhost:8080
const SOCKET_URL = "/";

const ChatPage = () => {
  const { userId, vendorId } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [vendor, setVendor] = useState(null);
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  const vId = localStorage.getItem("vendorId");
  const senderId = vId || userId;

  const getRoomId = (uId, vId) => [uId, vId].sort().join("");

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchMessages = async () => {
    try {
      const res = await axios.get(
        `${SOCKET_URL}/chat/prevmsg?userId=${userId}&vendorId=${vendorId}`
      );
      setMessages(res.data || []);
    } catch (err) {
      console.error("Error fetching messages", err);
    }
  };

  const fetchVendorDetails = async () => {
    try {
      const res = await axios.get(`${SOCKET_URL}/vendor/${vendorId}`);
      setVendor(res.data);
    } catch (err) {
      console.error("Error fetching vendor details", err);
    }
  };

  useEffect(() => {
    fetchVendorDetails();

    socketRef.current = io(SOCKET_URL, { transports: ["websocket"] });
    socketRef.current.emit("create-room", { userId, vendorId });

    socketRef.current.on("receiveMessage", (msg) => {
      setMessages((prev) => {
        if (
          prev.some(
            (m) =>
              m.timestamp === msg.timestamp &&
              m.sender.toString() === msg.sender.toString()
          )
        ) {
          return prev;
        }
        return [...prev, msg];
      });
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, [userId, vendorId]);

  useEffect(() => {
    fetchMessages();

    const markRead = async () => {
      try {
        await axios.post(`${SOCKET_URL}/chat/markAsRead`, {
          readerId: senderId,
          otherId: senderId === userId ? vendorId : userId,
        });
      } catch (err) {
        console.error("Error marking messages as read", err);
      }
    };

    markRead();
  }, [userId, vendorId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const msg = {
      sender: senderId,
      receiver: senderId === userId ? vendorId : userId,
      text: input,
      timestamp: new Date().toISOString(),
    };

    socketRef.current.emit("sendMessage", { msg });
    setInput("");
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-indigo-100 via-gray-600 to-pink-100">
      {/* Static Header */}
      <div className="p-4 bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-10">
        <h1 className="text-3xl font-bold text-indigo-800">Duvera</h1>
        {vendor && (
          <div className="mt-2 p-2 bg-white/70 backdrop-blur-sm rounded-lg shadow-sm">
            <p className="font-semibold text-indigo-700">{vendor.name}</p>
            <p className="text-gray-600 text-sm">{vendor.email}</p>
            <p className="text-gray-600 text-sm">{vendor.phone}</p>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto mb-4 px-2 py-2 space-y-3">
        <AnimatePresence>
          {messages.map((m, i) => {
            const isCustomer = m.sender.toString() === userId.toString();
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className={`p-3 rounded-2xl max-w-xs break-words shadow-md backdrop-blur-md text-2xl font-bold ${
                  isCustomer
                    ? "ml-auto bg-transparent text-black"
                    : "mr-auto bg-transparent text-gray-900"
                }`}
              >
                {m.text}
                <div className="text-xs text-gray-700 mt-1 text-right">
                  {new Date(m.timestamp).toLocaleTimeString()}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex space-x-2 p-2 bg-white/70 backdrop-blur-md sticky bottom-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white/60 backdrop-blur-sm placeholder-gray-400 transition-all"
          placeholder="Type a message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <motion.button
          onClick={sendMessage}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-5 py-3 bg-blue-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          Send
        </motion.button>
      </div>
    </div>
  );
};

export default ChatPage;
