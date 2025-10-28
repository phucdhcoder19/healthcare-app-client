import React from "react";
import { CalendarCheck, CalendarX, ClipboardList } from "lucide-react";

const iconMap = {
  total: <ClipboardList className="w-6 h-6 text-blue-600" />,
  completed: <CalendarCheck className="w-6 h-6 text-green-600" />,
  cancelled: <CalendarX className="w-6 h-6 text-red-600" />,
};

const StatCard = ({ title, count, type }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4 border border-gray-100 hover:shadow-md transition">
      <div className="bg-gray-100 p-3 rounded-full">{iconMap[type]}</div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h3 className="text-xl font-semibold">{count}</h3>
      </div>
    </div>
  );
};

export default StatCard;
