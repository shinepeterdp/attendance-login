import React, { useState, useEffect } from "react";
import "../css/Gradients.css"; // Import the gradients file

const AttendanceControls = () => {
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);
  const [workedHours, setWorkedHours] = useState("0h 0m 0s");

  const [isWorking, setIsWorking] = useState(false);

  // Lunch break states
  const [lunchStart, setLunchStart] = useState(null);
  const [lunchDuration, setLunchDuration] = useState(null); // live timer
  const [totalLunchTime, setTotalLunchTime] = useState(null); // final time after ending
  const [isLunch, setIsLunch] = useState(false);

  // Tea break states
  const [teaStart, setTeaStart] = useState(null);
  const [teaDuration, setTeaDuration] = useState(null); // live timer
  const [totalTeaTime, setTotalTeaTime] = useState(null); // final time after ending
  const [isTea, setIsTea] = useState(false);

  // Worked time updater
  useEffect(() => {
    let timer;
    if (isWorking && checkInTime) {
      timer = setInterval(() => {
        const now = new Date();
        const diffMs = now - checkInTime;
        const hours = Math.floor(diffMs / (1000 * 60 * 60));
        const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
        setWorkedHours(`${hours}h ${minutes}m ${seconds}s`);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isWorking, checkInTime]);

  // Lunch timer updater
  useEffect(() => {
    let timer;
    if (isLunch && lunchStart) {
      timer = setInterval(() => {
        const now = new Date();
        const diffMs = now - lunchStart;
        const hours = Math.floor(diffMs / (1000 * 60 * 60));
        const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
        setLunchDuration(`${hours}h ${minutes}m ${seconds}s`);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isLunch, lunchStart]);

  // Tea timer updater
  useEffect(() => {
    let timer;
    if (isTea && teaStart) {
      timer = setInterval(() => {
        const now = new Date();
        const diffMs = now - teaStart;
        const hours = Math.floor(diffMs / (1000 * 60 * 60));
        const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
        setTeaDuration(`${hours}h ${minutes}m ${seconds}s`);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTea, teaStart]);

  const handleCheckIn = () => {
    const now = new Date();
    setCheckInTime(now);
    setCheckOutTime(null);
    setWorkedHours("0h 0m 0s");
    setIsWorking(true);
    setIsLunch(false);
    setIsTea(false);
    setTotalLunchTime(null);
    setTotalTeaTime(null);
  };

  const handleCheckOut = () => {
    const now = new Date();
    setCheckOutTime(now);
    setIsWorking(false);
    setIsLunch(false);
    setIsTea(false);
  };

  // Lunch break toggle
  const handleLunchBreak = () => {
    if (!isLunch) {
      // Start lunch
      setLunchStart(new Date());
      setLunchDuration("0h 0m 0s");
      setIsLunch(true);
      setIsTea(false);
    } else {
      // End lunch
      const now = new Date();
      const diffMs = now - lunchStart;
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
      setTotalLunchTime(`${hours}h ${minutes}m ${seconds}s`);
      setIsLunch(false);
      setLunchStart(null);
    }
  };

  // Tea break toggle
  const handleTeaBreak = () => {
    if (!isTea) {
      // Start tea
      setTeaStart(new Date());
      setTeaDuration("0h 0m 0s");
      setIsTea(true);
      setIsLunch(false);
    } else {
      // End tea
      const now = new Date();
      const diffMs = now - teaStart;
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
      setTotalTeaTime(`${hours}h ${minutes}m ${seconds}s`);
      setIsTea(false);
      setTeaStart(null);
    }
  };

  const handleRefresh = () => {
    setCheckInTime(null);
    setCheckOutTime(null);
    setWorkedHours("0h 0m 0s");
    setIsWorking(false);

    setLunchStart(null);
    setLunchDuration(null);
    setTotalLunchTime(null);
    setIsLunch(false);

    setTeaStart(null);
    setTeaDuration(null);
    setTotalTeaTime(null);
    setIsTea(false);
  };

  return (
    <div className="attendance-container text-center space-y-6">
      {/* Buttons Section */}
      <div className="attendance-buttons flex justify-center gap-4 flex-wrap">
        <button 
          onClick={handleCheckIn} 
          className="btn btn-green" 
          disabled={!!checkInTime} // ✅ disable after first click
        >
          Check In
        </button>

        <button 
          onClick={handleCheckOut} 
          className="btn btn-red"
          disabled={!isWorking || isLunch || isTea} // ✅ disable while not working or on break
        >
          Check Out
        </button>

        <button 
          onClick={handleLunchBreak} 
          className="btn btn-yellow"
          disabled={!isWorking || isTea} // ✅ only when working and not on tea
        >
          {isLunch ? "End Lunch Break" : "Start Lunch Break"}
        </button>

        <button 
          onClick={handleTeaBreak} 
          className="btn btn-orange"
          disabled={!isWorking || isLunch} // ✅ only when working and not on lunch
        >
          {isTea ? "End Tea Break" : "Start Tea Break"}
        </button>

        <button onClick={handleRefresh} className="btn btn-blue">
          Refresh
        </button>
      </div>

      {/* Info Section */}
      <div className="attendance-info text-lg space-y-2">
        {checkInTime && <p>✅ Checked in at: <strong>{checkInTime.toLocaleTimeString()}</strong></p>}
        {checkOutTime && <p>🛑 Checked out at: <strong>{checkOutTime.toLocaleTimeString()}</strong></p>}
        {workedHours && isWorking && <p>⏱ Worked: <strong>{workedHours}</strong></p>}

        {lunchDuration && isLunch && <p>🍱 Lunch Break (Ongoing): <strong>{lunchDuration}</strong></p>}
        {totalLunchTime && !isLunch && <p>🍱 Total Lunch Time Taken: <strong>{totalLunchTime}</strong></p>}

        {teaDuration && isTea && <p>☕ Tea Break (Ongoing): <strong>{teaDuration}</strong></p>}
        {totalTeaTime && !isTea && <p>☕ Total Tea Time Taken: <strong>{totalTeaTime}</strong></p>}
      </div>
    </div>
  );
};

export default AttendanceControls;
