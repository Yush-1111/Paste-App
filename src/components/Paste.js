import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const Paste = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const pastes = useSelector((state) => state.paste.pastes || []);

  const filteredData = pastes.filter((paste) =>
    (paste.title || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (pasteId) => {
    dispatch(removeFromPastes(pasteId));
   
  };

  const handleShare = async (pasteId) => {
    const shareUrl = `${window.location.origin}/paste/${pasteId}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check out my paste!",
          url: shareUrl,
        });
      } catch (error) {
        console.log("Share canceled or failed", error);
      }
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast.success("🔗 Link copied to clipboard!");
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("📋 Copied to clipboard!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 py-8 px-4"
    >
      {/* Search Bar */}
      <div className="flex justify-center mb-8">
        <input
          className="w-full max-w-md border border-gray-300 rounded-xl p-3 text-gray-800 shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-300"
          value={searchTerm}
          type="search"
          placeholder="🔍 Search pastes..."
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Paste Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto "
      >
        {filteredData.length > 0 ? (
          filteredData.map((paste, index) => (
            <motion.div
              key={paste._id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white p-5 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-200 flex flex-col justify-between "
            >
              {/* Title */}
              <div className="border-[0.5px] border-black rounded-lg p-2">

              <h2 className="text-lg font-semibold text-gray-800 truncate mb-2">
                {paste.title || "Untitled Paste"}
              </h2>

              {/* Content Preview */}
              <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                {paste.content || "No content available..."}
              </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-row gap-2 justify-between mt-4">
                <Link
                  to={`/?pasteId=${paste._id}`}
                  className="px-3 py-1.5 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition text-sm font-medium shadow"
                >
                   Edit
                </Link>
                <Link
                  to={`/paste/${paste._id}`}
                  className="px-3 py-1.5 rounded-lg bg-green-500 text-white hover:bg-green-600 transition text-sm font-medium shadow"
                >
                   View
                </Link>
                <button
                  onClick={() => handleDelete(paste._id)}
                  className="px-3 py-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600 transition text-sm font-medium shadow"
                >
                   Delete
                </button>
                <button
                  onClick={() => handleCopy(paste.content)}
                  className="px-3 py-1.5 rounded-lg bg-yellow-400 text-gray-800 hover:bg-yellow-500 transition text-sm font-medium shadow"
                >
                   Copy
                </button>
                <button
                  onClick={() => handleShare(paste._id)}
                  className="px-3 py-1.5 rounded-lg bg-purple-500 text-white hover:bg-purple-600 transition text-sm font-medium shadow"
                >
                   Share
                </button>
              </div>

              {/* Timestamp */}
              <p className="text-xs text-gray-400 mt-3 text-right italic">
                {new Date(paste.createdAt).toLocaleString()}
              </p>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-600 text-lg font-medium">
            No pastes found 🫤
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Paste;
