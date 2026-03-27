import React from "react";
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p._id === id);

  if (!paste) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 text-center">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">
          ⚠️ Paste not found!
        </h2>
        <Link
          to="/"
          className="px-6 py-2 bg-indigo-500 text-white rounded-xl shadow hover:bg-indigo-600 transition"
        >
          Go Back Home
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-8 md:p-12"
      >
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
          📄 View Paste
        </h1>

        {/* Title Field */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col mb-6"
        >
          <label className="text-gray-600 text-sm font-medium mb-2">
            Paste Title
          </label>
          <input
            className="p-3 rounded-xl text-gray-700 border border-gray-300 shadow-sm bg-gray-100 outline-none focus:ring-2 focus:ring-indigo-300 transition"
            type="text"
            value={paste.title}
            disabled
          />
        </motion.div>

        {/* Content Area */}
        <motion.div
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col"
        >
          <label className="text-gray-600 text-sm font-medium mb-2">
            Paste Content
          </label>
          <textarea
            className="p-4 border border-gray-300 rounded-xl bg-gray-100 text-gray-800 shadow-sm outline-none focus:ring-2 focus:ring-indigo-300 transition resize-none min-h-[250px]"
            value={paste.content}
            disabled
            rows={12}
          ></textarea>
        </motion.div>

        {/* Footer Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center mt-8 text-gray-600 text-sm"
        >
          <p>
            🕒 Created on:{" "}
            <span className="font-semibold">
              {new Date(paste.createdAt).toLocaleString()}
            </span>
          </p>
          <Link
            to="/"
            className="mt-4 md:mt-0 px-5 py-2 bg-indigo-500 text-white rounded-xl shadow hover:bg-indigo-600 transition font-medium"
          >
            🔙 Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ViewPaste;
