import React from "react";

const AppointmentCard = ({ appointment }) => {
  console.log("AppointmentCard appointment", appointment);
  return (
    <div className="flex justify-between border border-gray-200 p-4 rounded-lg shadow mb-4">
      <div className="flex flex-col items-center">
        <img src="" alt="" />
      </div>
      <div className="flex flex-col items-center">
        <p className="text-blue-500 font-light text-lg">Patient</p>
        <p>{appointment.user_id}</p>
      </div>
      <div className="flex flex-col items-center">
        <p className="text-blue-400 font-light text-lg">Date</p>
        <p>{appointment.date || "Today"}</p>
      </div>
      <div className="flex flex-col items-center">
        <p className="text-blue-500 font-light text-lg">Time</p>
        <p>{appointment.appointment_time || "11:00AM"}</p>
      </div>
      <div className="flex flex-col items-center">
        <p className="text-blue-500 font-light text-lg">Type</p>
        <p>{appointment.consultant_type || "General"}</p>
      </div>
      <div className="flex flex-col items-center">
        <p className="text-blue-500 font-light text-lg">Status</p>
        <p>{appointment.status || "Pending"}</p>
      </div>
      <a
        href="https://meet.google.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 border border-blue-500 bg-white hover:bg-blue-100 text-blue-600 hover:text-blue-700 font-semibold px-6 py-3 rounded-xl shadow transition duration-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
          className="w-5 h-5"
        >
          <path d="M17.5 10.5V6.75A2.25 2.25 0 0015.25 4.5H4.5A2.25 2.25 0 002.25 6.75v10.5A2.25 2.25 0 004.5 19.5h10.75a2.25 2.25 0 002.25-2.25V13.5l3 3V7.5l-3 3z" />
        </svg>
        <span>Join Google Meet</span>
      </a>
    </div>
  );
};

export default AppointmentCard;
