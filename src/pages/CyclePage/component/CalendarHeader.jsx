// CyclePage/component/CalendarHeader.jsx
import React from "react";
import { format } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CalendarHeader = ({ currentMonth, onPrev, onNext }) => {
  return (
    <div className="flex bg-white items-center justify-between mb-4">
      <button
        onClick={onPrev}
        className="p-2 rounded-full hover:bg-gray-200 transition"
      >
        <ChevronLeft size={24} />
      </button>

      <h2 className="text-xl font-semibold text-rose-500">
        Tháng {format(currentMonth, "M")} - {format(currentMonth, "yyyy")}
      </h2>

      <button
        onClick={onNext}
        className="p-2 rounded-full hover:bg-gray-200 transition"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default CalendarHeader;
