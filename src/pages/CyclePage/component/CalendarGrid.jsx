// CyclePage/component/CalendarGrid.jsx
import React from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
} from "date-fns";

const getDayType = (dateStr, cycleDays) => {
  const match = cycleDays.find((day) => day.date === dateStr);
  return match?.type || "safe";
};

const getStyle = (type) => {
  switch (type) {
    case "menstrual":
      return "bg-red-200 text-red-700";
    case "ovulation":
      return "bg-yellow-300 text-yellow-800";
    case "fertile":
      return "bg-orange-200 text-orange-700";
    case "safe":
      return "bg-green-100 text-green-700";
    default:
      return "";
  }
};

const CalendarGrid = ({ currentMonth, cycleDays }) => {
  console.log("cirleDays: in grid", cycleDays);
  console.log("currentMonth", currentMonth);
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const rows = [];
  let day = startDate;
  let formattedDate = "";

  while (day <= endDate) {
    const days = [];
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, "d");
      const dateStr = format(day, "yyyy-MM-dd");
      const type = getDayType(dateStr, cycleDays);

      days.push(
        <div
          key={day}
          className={`text-sm p-2 text-center border border-gray-200 h-[55px]  w-full ${
            isSameMonth(day, monthStart)
              ? getStyle(type)
              : "bg-gray-100 text-gray-400"
          }`}
        >
          {formattedDate}
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div key={day} className="grid grid-cols-7">
        {days}
      </div>
    );
  }

  return (
    <div className="border rounded-lg overflow-hidden shadow">
      <div className="grid grid-cols-7 bg-gray-100 text-center font-medium">
        <div>Thứ 2</div>
        <div>Thứ 3</div>
        <div>Thứ 4</div>
        <div>Thứ 5</div>
        <div>Thứ 6</div>
        <div>Thứ 7</div>
        <div>CN</div>
      </div>
      {rows}
    </div>
  );
};

export default CalendarGrid;
