import React, { useState } from "react";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import { addMonths, subMonths } from "date-fns";
import { useLocation } from "react-router-dom";
import { Droplet, Sun, HeartPulse, ShieldCheck, CalendarX } from "lucide-react";

const CycleResult = () => {
  const location = useLocation();
  const { calculatedCycle, currentMonth, cycleDays } = location.state || {};
  const [month, setMonth] = useState(currentMonth);

  return (
    <div className="bg-gradient-to-b from-pink-100 via-white to-white min-h-screen py-8">
      {calculatedCycle && (
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6 border border-rose-100">
          <CalendarHeader
            currentMonth={month}
            onPrev={() => setMonth((prev) => subMonths(prev, 1))}
            onNext={() => setMonth((prev) => addMonths(prev, 1))}
          />
          <CalendarGrid currentMonth={month} cycleDays={cycleDays} />

          {/* Legend with Icons */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <Droplet size={16} className="text-red-500" />
              <span className="bg-red-200 px-2 py-0.5 rounded text-red-700">
                Ngày hành kinh
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Sun size={16} className="text-yellow-500" />
              <span className="bg-yellow-300 px-2 py-0.5 rounded text-yellow-800">
                Ngày rụng trứng
              </span>
            </div>
            <div className="flex items-center gap-2">
              <HeartPulse size={16} className="text-orange-500" />
              <span className="bg-orange-200 px-2 py-0.5 rounded text-orange-700">
                Ngày dễ thụ thai
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-green-500" />
              <span className="bg-green-100 px-2 py-0.5 rounded text-green-700">
                Ngày an toàn
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarX size={16} className="text-gray-400" />
              <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-500">
                Ngoài tháng
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CycleResult;
