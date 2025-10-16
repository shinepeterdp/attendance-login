import React, { useState } from "react";

const Attendance = () => {
  const [attendance, setAttendance] = useState([]); // stores attendance history
  const [isCheckedIn, setIsCheckedIn] = useState(false); // track if user is checked-in
  const [checkInTime, setCheckInTime] = useState(null); // store check-in time

  // Function to format time nicely
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };

  // Check-In button click
  const handleCheckIn = () => {
    if (isCheckedIn) return; // prevent multiple check-ins

    const now = new Date();
    setCheckInTime(now);
    setIsCheckedIn(true);
  };

  // Check-Out button click
  const handleCheckOut = () => {
    if (!isCheckedIn) return; // prevent check-out without check-in

    const now = new Date();

    // Calculate total hours worked
    const totalMs = now - checkInTime;
    const totalHours = Math.floor(totalMs / (1000 * 60 * 60));
    const totalMinutes = Math.floor((totalMs / (1000 * 60)) % 60);

    // Create new record
    const newRecord = {
      date: new Date().toLocaleDateString(),
      checkIn: formatTime(checkInTime),
      checkOut: formatTime(now),
      total: `${totalHours}h ${totalMinutes}m`,
    };

    // Update attendance state
    setAttendance([newRecord, ...attendance]);

    // Reset states
    setIsCheckedIn(false);
    setCheckInTime(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Attendance System</h1>

      {/* Buttons */}
      <div className="space-x-4 mb-6">
        <button
          onClick={handleCheckIn}
          disabled={isCheckedIn}
          className={`px-4 py-2 rounded text-white ${
            isCheckedIn ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
          }`}
        >
          Check In
        </button>

        <button
          onClick={handleCheckOut}
          disabled={!isCheckedIn}
          className={`px-4 py-2 rounded text-white ${
            !isCheckedIn ? "bg-gray-400 cursor-not-allowed" : "bg-red-500 hover:bg-red-600"
          }`}
        >
          Check Out
        </button>
      </div>

      {/* Attendance Table */}
      <table className="w-full border-collapse border border-gray-300 text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 p-2">Date</th>
            <th className="border border-gray-300 p-2">Check-in</th>
            <th className="border border-gray-300 p-2">Check-out</th>
            <th className="border border-gray-300 p-2">Total Hours</th>
          </tr>
        </thead>
        <tbody>
          {attendance.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-4">
                No records yet
              </td>
            </tr>
          ) : (
            attendance.map((record, index) => (
              <tr key={index}>
                <td className="border border-gray-300 p-2">{record.date}</td>
                <td className="border border-gray-300 p-2">{record.checkIn}</td>
                <td className="border border-gray-300 p-2">{record.checkOut}</td>
                <td className="border border-gray-300 p-2">{record.total}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Attendance;
