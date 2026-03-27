import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { motion } from "framer-motion";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, allPastes]);

  function createPaste() {
    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-200 via-indigo-100 to-blue-200 p-6"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 md:p-10"
      >
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8">
           {pasteId ? "Update Your Paste" : "Create a New Paste"}
        </h1>

        {/* Input Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <input
            className="w-full md:flex-1 p-3 rounded-xl text-gray-800 border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 outline-none transition duration-300"
            type="text"
            placeholder="Enter paste title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={createPaste}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition duration-300"
          >
            {pasteId ? "💾 Update Paste" : " Create Paste"}
          </motion.button>
        </div>

        {/* Textarea Section */}
        <motion.textarea
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full mt-8 p-4 border border-gray-300 rounded-xl text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 outline-none transition duration-300 resize-none min-h-[250px]"
          value={value}
          placeholder="Write or paste your text here..."
          onChange={(e) => setValue(e.target.value)}
          rows={10}
        ></motion.textarea>

        {/* Footer */}
        <div className="text-center mt-6 text-gray-500 text-sm">
          Made with ❤️ using React + Redux
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Home;
