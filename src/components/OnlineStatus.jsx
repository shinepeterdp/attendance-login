import React from "react";

const OnlineStatus = () => {
  return (
    <div
      title="✨You’re online and visible to your team."
      className="fixed bottom-3 left-1/2 transform -translate-x-1/2 z-50 flex items-center space-x-2 cursor-default select-none bg-white bg-opacity-80 backdrop-blur-md px-3 py-1 rounded-full shadow-lg"
      style={{ userSelect: "none" }}
    >
      {/* Green glowing circle */}
      <span className="relative flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
      </span>
      <span className="text-green-700 font-semibold">Online</span>
    </div>
  );
};

export default OnlineStatus;
