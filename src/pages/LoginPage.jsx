import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import heroImage from "../assets/login-img.png";
import logo from "../assets/schoenen-logo.png";

const LoginPage = () => {
  const navigate = useNavigate();

  // State to toggle password visibility
  const [showPassword, setShowPassword] = useState(false);

  // State to store user input for email and password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // State to store current date and time
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update the currentTime state every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Dummy user accounts for login validation
  const companyAccounts = [
    { email: "abc@gmail.com", password: "12345" },
    { email: "employee2@company.com", password: "password" },
  ];

  // Handler for login form submission
  const handleLogin = (e) => {
    e.preventDefault();

    // Validate input fields
    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    // Check if entered credentials match any dummy account
    const user = companyAccounts.find(
      (acc) => acc.email === email && acc.password === password
    );

    if (!user) {
      alert("Invalid credentials. Please contact your company admin.");
      return;
    }

    // Store login status and redirect to home page
    localStorage.setItem("isLoggedIn", "true");
    navigate("/home");
  };

  return (
    <motion.div
      // Animation settings for page mount/unmount
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}

      // Background gradient and full screen centering
      className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-pink-100 via-pink-200 to-violet-300"
    >
      {/* Container wrapping left image and right login form */}
      <div className="max-w-[1300px] w-full rounded-xl overflow-hidden flex flex-col md:flex-row">

        {/* Left side - Hero image visible on medium+ screens */}
        <div className="hidden md:flex md:w-8/12 items-center justify-center p-4">
          <img
            src={heroImage}
            alt="Hero"
            className="w-[90%] max-w-[750px] object-contain ml-[100px]"
          />
        </div>

        {/* Right side - Login form and date/time */}
        <div className="w-full md:w-4/12 flex flex-col items-center justify-center p-6 md:pl-12 md:pr-4 ">

          {/* Date & Time section */}
          <div className="mb-6 w-full max-w-md text-center select-none">
            <p className="text-lg font-semibold text-gray-800 drop-shadow-md">
              {currentTime.toLocaleDateString(undefined, {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="text-3xl font-mono font-bold text-black-700 drop-shadow-lg mt-1">
              {currentTime.toLocaleTimeString()}
            </p>
          </div>

          {/* Login form container */}
          <div className="w-full max-w-md p-8 rounded-lg shadow-lg">

            {/* Logo */}
            <img src={logo} alt="Schoenen Logo" className="h-14 mb-4 mx-auto" />

            {/* Welcome message */}
            <h2 className="text-2xl font-bold mb-1 text-gray-800 text-center">
              Hey Buddy🤗😉!!!
            </h2>

            {/* Subtext */}
            <p className="text-sm text-gray-500 mb-6 text-center">
              It only takes a second....One click and you’re in.!!
            </p>

            {/* Login form */}
            <form onSubmit={handleLogin}>

              {/* Email input */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your email"
                />
              </div>

              {/* Password input with show/hide toggle */}
              <div className="mb-4 relative">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your password"
                />
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-9 right-3 cursor-pointer text-gray-600 select-none"
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full py-2 px-4 rounded-md text-white font-semibold bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-purple-800 transition"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LoginPage;
