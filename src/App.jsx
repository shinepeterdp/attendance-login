import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import AttendanceHistory from "./components/AttendanceHistory"

const App = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
};



export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
