import React from "react";
import { format } from "date-fns";

const Morning = [
  "08:00:00", "08:30:00", "09:00:00", "09:30:00", "10:00:00", "10:30:00", "11:00:00"
];
const Afternoon = [
  "13:00:00", "13:30:00", "14:00:00", "14:30:00", "15:00:00", "15:30:00", "16:00:00"
];

export default function TimeSlotCard({ selectedDate, setSelectedDate, selectedTime, setSelectedTime, timeslots }) {
  // Lọc các khung giờ có thể đặt theo ngày đã chọn
  const availableTimes = timeslots?.find(ts => ts.date === selectedDate)?.appointment_times || [];

  return (
    <div className="flex flex-col items-center justify-center px-4">
      <div className="p-6 w-fullrounded-lg space-y-6 min-h-[150px] bg-white shadow">
        <h2 className="text-xl font-semibold text-blue-700 mb-2">Chọn ngày tư vấn</h2>
        <input
          type="date"
          className="border border-gray-300 rounded px-4 py-2 w-full"
          value={selectedDate}
          onChange={e => {
            setSelectedDate(e.target.value);
            setSelectedTime(""); // reset time khi đổi ngày
          }}
        />
      </div>
      <div className="border-2 border-sky-400 p-6 w-full rounded-lg mx-auto mt-8 space-y-6 min-h-[300px] bg-white shadow">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Chọn khung giờ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-blue-600 mb-2">Buổi sáng</h3>
            <div className="flex flex-wrap gap-4">
              {Morning.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  disabled={!availableTimes.includes(slot)}
                  className={`p-2 w-[90px] rounded-lg font-light border cursor-pointer transition
                    ${selectedTime === slot ? "bg-blue-600 text-white border-blue-700" : "bg-blue-100 text-blue-700 border-gray-400"}
                    ${!availableTimes.includes(slot) ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-200"}`}
                  onClick={() => setSelectedTime(slot)}
                >
                  {slot.slice(0, 5)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-blue-600 mb-2">Buổi chiều</h3>
            <div className="flex flex-wrap gap-4">
              {Afternoon.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  disabled={!availableTimes.includes(slot)}
                  className={`p-2 w-[90px] rounded-lg font-light border cursor-pointer transition
                    ${selectedTime === slot ? "bg-blue-600 text-white border-blue-700" : "bg-blue-100 text-blue-700 border-gray-400"}
                    ${!availableTimes.includes(slot) ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-200"}`}
                  onClick={() => setSelectedTime(slot)}
                >
                  {slot.slice(0, 5)}
                </button>
              ))}
            </div>
          </div>
        </div>
        {selectedTime && (
          <div className="mt-6 text-center text-blue-700 font-semibold">
            Bạn đã chọn: <span className="underline">{format(new Date(selectedDate), "dd/MM/yyyy")}</span> lúc <span className="underline">{selectedTime.slice(0, 5)}</span>
          </div>
        )}
      </div>
    </div>
  );
}