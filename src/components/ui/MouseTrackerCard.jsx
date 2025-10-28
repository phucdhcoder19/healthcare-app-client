import React, { useRef, useState } from "react";
import { useMousePosition } from "../../hooks/useMousePosition";

export default function MouseTrackerCard() {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useMousePosition(cardRef, ({ x, y }) => {
    setPosition({ x, y });
  });

  return (
    <div
      ref={cardRef}
      className="w-80 h-40 bg-white rounded-xl shadow-lg p-4 relative overflow-hidden border border-gray-200"
    >
      <p className="text-sm text-gray-700 font-semibold">Di chuyển chuột trong khung:</p>
      <div className="absolute bottom-2 right-2 text-xs text-gray-500">
        x: {Math.round(position.x)} | y: {Math.round(position.y)}
      </div>
    </div>
  );
}
