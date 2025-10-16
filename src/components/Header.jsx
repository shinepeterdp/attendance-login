import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { gradients } from "../css/gradients";

const Header = () => {
  const navigate = useNavigate();

  // Handle logout and redirect to login
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <>
      {/* Animated Sticky Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`w-full fixed top-0 left-0 z-50 ${gradients.white} shadow-md px-6 py-4 flex justify-between items-center`}
      >
        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Welcome back, Dear! 😀
        </h1>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className={`${gradients.redButton} text-white px-5 py-2 rounded-lg shadow-lg transition-transform transform hover:scale-105`}
        >
          Logout
        </button>
      </motion.header>

      {/* Spacer div so main content won't overlap header */}
      <div className="h-20 md:h-24"></div>
    </>
  );
};

export default Header;
