import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const AppointmentStatsChart = () => {
  const data = [
    { month: "Jan", appointments: 15 },
    { month: "Feb", appointments: 20 },
    { month: "Mar", appointments: 35 },
    { month: "Apr", appointments: 40 },
    { month: "May", appointments: 30 },
    { month: "Jun", appointments: 25 },
  ];

  return (
    <div className="bg-white p-4 rounded shadow w-full h-[400px]">
      <h2 className="text-xl font-semibold mb-4">
        Thống kê cuộc hẹn theo tháng
      </h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="appointments" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AppointmentStatsChart;
