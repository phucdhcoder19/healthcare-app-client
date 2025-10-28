// src/pages/BookedPage.jsx
import React, { use, useContext, useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AuthContext } from "../../../context/AuthContext";

const getStatusVariant = (status) => {
  switch (status) {
    case "confirmed":
      return "default";
    case "past":
      return "secondary";
    case "canceled":
      return "destructive";
    default:
      return "outline";
  }
};

const BookedPage = () => {
  const { getAllAppointments } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  useEffect(() => {
    const fetchAppointments = async () => {
      const res = await getAllAppointments();
      if (res.data.success) {
        setAppointments(res.data.data);
      } else {
        console.error("Failed to fetch appointments:", res.data.message);
      }
    };
    fetchAppointments();
  }, []);
  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-pink-50 rounded-xl shadow-lg min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
        📅 Lịch hẹn của bạn
      </h2>

      <Tabs
        defaultValue="upcoming"
        className="w-full max-w-3xl mx-auto bg-white rounded-lg shadow p-4"
      >
        <TabsList className="grid w-full grid-cols-3 bg-blue-100 rounded mb-4">
          <TabsTrigger
            value="upcoming"
            className="data-[state=active]:bg-blue-500 data-[state=active]:text-white"
          >
            🔜 Sắp tới
          </TabsTrigger>
          <TabsTrigger
            value="past"
            className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
          >
            ✅ Đã khám
          </TabsTrigger>
          <TabsTrigger
            value="canceled"
            className="data-[state=active]:bg-red-500 data-[state=active]:text-white"
          >
            ❌ Đã hủy
          </TabsTrigger>
        </TabsList>

        {["upcoming", "past", "canceled"].map((tab) => {
          const filtered = appointments.filter((a) => {
            if (tab === "upcoming") return a.status === "pending";
            if (tab === "past")
              return a.status === "confirmed" || a.status === "past";
            if (tab === "canceled") return a.status === "canceled";
            return false;
          });

          return (
            <TabsContent
              key={tab}
              value={tab}
              className="mt-2 max-h-[400px] w-full overflow-y-auto"
            >
              <div className="flex flex-wrap gap-4 w-full">
                {filtered.length === 0 ? (
                  <p className="text-gray-500 text-center">
                    Không có lịch hẹn nào.
                  </p>
                ) : (
                  filtered.map((appt) => (
                    <Card
                      key={appt.appointment_id}
                      className="transition hover:bg-blue-200 border-l-4 border-blue-300 w-[360px]"
                    >
                      <CardHeader>
                        <CardTitle className="text-lg text-blue-700">
                          👨‍⚕️ BS. {appt.doctor_name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-gray-700 space-y-1">
                        <p>📆 Ngày: {appt.appointment_date}</p>
                        <p>⏰ Giờ: {appt.appointment_time}</p>
                        <p>🩺 Giá: {appt.price_apm}</p>
                        <p>🏥 Trạng thái: {appt.status}</p>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
};

export default BookedPage;
