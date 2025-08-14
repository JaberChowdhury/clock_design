import React, { useEffect, useState, useRef } from "react";
import Circle from "./Circle";

const Clock: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const clockRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(0);

  // Update every second
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Update size dynamically based on container
  useEffect(() => {
    const updateSize = () => {
      if (clockRef.current) {
        const rect = clockRef.current.getBoundingClientRect();
        setSize(Math.min(rect.width, rect.height));
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Calculate degrees for clock hands
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours() % 12;

  const secondDeg = seconds * 6; // 360/60
  const minuteDeg = minutes * 6 + seconds * 0.1; // 360/60 + smooth
  const hourDeg = hours * 30 + minutes * 0.5; // 360/12 + smooth

  // Convert px to % based on parent size
  const hourHandHeight = size * 0.35; // 35% of clock size
  const minuteHandHeight = size * 0.45; // 45%
  const secondHandHeight = size * 0.5; // 50%
  const centerDotSize = size * 0.05; // 5% of clock size

  return (
    <Circle>
      <div
        ref={clockRef}
        className="flex justify-center items-center w-full h-full bg-gray-100"
      >
        <div className="relative w-4/5 h-4/5 rounded-full border-8 border-gray-800 bg-white shadow-lg">
          {/* Hour Hand */}
          <div
            className="absolute top-1/2 left-1/2 bg-gray-800"
            style={{
              width: `${size * 0.015}px`, // 1.5% of size
              height: `${hourHandHeight}px`,
              transformOrigin: "bottom center",
              transform: `translate(-50%, -100%) rotate(${hourDeg}deg)`,
              borderRadius: `${size * 0.0075}px`,
            }}
          />
          {/* Minute Hand */}
          <div
            className="absolute top-1/2 left-1/2 bg-gray-600"
            style={{
              width: `${size * 0.01}px`,
              height: `${minuteHandHeight}px`,
              transformOrigin: "bottom center",
              transform: `translate(-50%, -100%) rotate(${minuteDeg}deg)`,
              borderRadius: `${size * 0.005}px`,
            }}
          />
          {/* Second Hand */}
          <div
            className="absolute top-1/2 left-1/2 bg-red-500"
            style={{
              width: `${size * 0.005}px`,
              height: `${secondHandHeight}px`,
              transformOrigin: "bottom center",
              transform: `translate(-50%, -100%) rotate(${secondDeg}deg)`,
              borderRadius: `${size * 0.0025}px`,
            }}
          />
          {/* Center dot */}
          <div
            className="absolute top-1/2 left-1/2 bg-gray-900 rounded-full"
            style={{
              width: `${centerDotSize}px`,
              height: `${centerDotSize}px`,
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>
      </div>
    </Circle>
  );
};

export default Clock;
