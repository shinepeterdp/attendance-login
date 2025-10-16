import React, { useState } from "react";
import OnlineStatus from "../components/OnlineStatus";
import Header from "../components/Header";
import SalarySlip from "../components/SalarySlip";
import FireworksEffect from "../components/FireWorksEffect";
import { gradients } from "../css/gradients";
import { employeeData } from "../data/employeeData";
import "../css/HomePage.css";

const HomePage = () => {
  // ✅ Attendance state
  const [records, setRecords] = useState([]);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);
  const [breakStart, setBreakStart] = useState(null); // Track breaks

  // ✅ Format time
  const getTime = () => new Date().toLocaleTimeString();

  // ✅ Handle Check In
  const handleCheckIn = () => {
    if (!isCheckedIn) {
      const now = new Date();
      setIsCheckedIn(true);
      setCheckInTime(now);

      setRecords([
        ...records,
        {
          date: now.toLocaleDateString(),
          checkIn: now.toLocaleTimeString(),
          checkOut: "",
          breaks: [],
          totalBreak: 0,
          totalHours: "",
        },
      ]);
    }
  };

  // ✅ Handle Break (Start / End)
  const handleBreak = () => {
    if (breakStart) {
      // Break End
      const breakEnd = new Date();
      const duration =
        (breakEnd.getTime() - breakStart.getTime()) / 1000 / 60; // minutes

      const updatedRecords = [...records];
      const lastRecord = updatedRecords[updatedRecords.length - 1];

      lastRecord.breaks.push({
        start: breakStart.toLocaleTimeString(),
        end: breakEnd.toLocaleTimeString(),
        duration: duration.toFixed(1),
      });

      // Update total break time
      lastRecord.totalBreak = lastRecord.breaks.reduce(
        (sum, b) => sum + parseFloat(b.duration),
        0
      );

      setRecords(updatedRecords);
      setBreakStart(null);
    } else {
      // Break Start
      setBreakStart(new Date());
    }
  };

  // ✅ Handle Check Out
  const handleCheckOut = () => {
    if (isCheckedIn && !breakStart) {
      const now = new Date();
      const updatedRecords = [...records];
      const lastRecord = updatedRecords[updatedRecords.length - 1];

      lastRecord.checkOut = now.toLocaleTimeString();

      // Total work duration (minus breaks)
      const totalWorkMinutes =
        (now.getTime() - checkInTime.getTime()) / 1000 / 60 -
        lastRecord.totalBreak;

      const hours = Math.floor(totalWorkMinutes / 60);
      const minutes = Math.round(totalWorkMinutes % 60);

      lastRecord.totalHours = `${hours}h ${minutes}m`;

      setRecords(updatedRecords);
      setIsCheckedIn(false);
      setCheckInTime(null);
    }
  };

  return (
    <div className={`p-4 sm:p-6 min-h-screen ${gradients.pageBg}`}>
      <Header />
      <OnlineStatus />
      <FireworksEffect />

      {/* ✅ Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Tasks */}
        <div className={`${gradients.purple} shadow-lg p-4 rounded-xl text-white`}>
          <h2 className="text-sm opacity-90 underline">Tasks</h2>
          <p className="text-3xl font-bold">18</p>
        </div>

        {/* Salary */}
        <div className={`${gradients.green} shadow-lg p-4 rounded-xl text-white flex flex-col justify-between`}>
          <div>
            <h2 className="text-sm opacity-90 underline">Salary</h2>
            <p className="text-3xl font-bold">₹{employeeData.net}</p>
          </div>
          <SalarySlip employee={employeeData} />
        </div>

        {/* Attendance */}
        <div className={`${gradients.yellow} shadow-lg p-4 rounded-xl text-white`}>
          <h2 className="text-sm opacity-90 underline">Attendance</h2>
          <p className="text-3xl font-bold">{records.length} Days</p>
        </div>
      </div>

      {/* ✅ Attendance Controls */}
      <div className="bg-white shadow-lg p-6 rounded-xl mb-6">
        <h2 className="text-lg font-semibold mb-4">Attendance Controls</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Check In */}
          <button
            onClick={handleCheckIn}
            disabled={isCheckedIn}
            className={`px-6 py-2 rounded-xl text-white font-semibold transition-all ${
              isCheckedIn
                ? "bg-gray-400 cursor-not-allowed"
                : `${gradients.blue} hover:opacity-90`
            }`}
          >
            Check In
          </button>

          {/* Break */}
          <button
            onClick={handleBreak}
            disabled={!isCheckedIn}
            className={`px-6 py-2 rounded-xl text-white font-semibold transition-all ${
              !isCheckedIn
                ? "bg-gray-400 cursor-not-allowed"
                : `${gradients.yellow} hover:opacity-90`
            }`}
          >
            {breakStart ? "End Break" : "Take Break"}
          </button>

          {/* Check Out */}
          <button
            onClick={handleCheckOut}
            disabled={!isCheckedIn || breakStart}
            className={`px-6 py-2 rounded-xl text-white font-semibold transition-all ${
              isCheckedIn && !breakStart
                ? `${gradients.red} hover:opacity-90`
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Check Out
          </button>
        </div>
      </div>

      {/* ✅ Attendance Records Table */}
      <div className="bg-white shadow-lg p-6 rounded-xl overflow-x-auto">
        <h2 className="text-lg font-semibold mb-4">Attendance Records</h2>
        <table className="min-w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Check In</th>
              <th className="border px-4 py-2">Breaks</th>
              <th className="border px-4 py-2">Total Break</th>
              <th className="border px-4 py-2">Check Out</th>
              <th className="border px-4 py-2">Total Hours</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec, i) => (
              <tr key={i} className="text-center">
                <td className="border px-4 py-2">{rec.date}</td>
                <td className="border px-4 py-2">{rec.checkIn}</td>
                <td className="border px-4 py-2">
                  {rec.breaks.map((b, j) => (
                    <div key={j}>
                      {b.start} - {b.end} ({b.duration}m)
                    </div>
                  ))}
                </td>
                <td className="border px-4 py-2">{rec.totalBreak}m</td>
                <td className="border px-4 py-2">{rec.checkOut}</td>
                <td className="border px-4 py-2">{rec.totalHours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HomePage;
