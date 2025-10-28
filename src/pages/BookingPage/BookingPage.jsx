import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import DoctorCard from "./component/DoctorCard";
import { useEffect } from "react";
import BookingCard from "./component/BookingCard";
import { DoctorContext } from "../../../context/DoctorContext";
import { AuthContext } from "../../../context/AuthContext";
import axios from "axios";
const BookingPage = () => {
  const navigate = useNavigate();
  const { doctors, getAllDoctors, getAvailableTimeslots, availableTimeslots } =
    useContext(DoctorContext);
  const [selectedDate, setSelectedDate] = useState(false);
  const { authUser } = useContext(AuthContext);
  const [isSelectedDoctor, setIsSelectedDoctor] = useState("");
  console.log("isSelectedDoctor", isSelectedDoctor);
  const [bookingData, setBookingData] = useState({
    user_id: authUser?.user_id || "",
    doctor_id: isSelectedDoctor,
    timeslot_id: "",
    status: "pending",
    rating: null,
    feedback: "",
    descriptions: "",
    price_apm: 200000,
    consultant_type: "",
    appointment_time: "",
    booking: 1,
    created_at: "",
    updated_at: "",
  });
  useEffect(() => {
    if (!authUser) {
      navigate("/login", { replace: true });
    }
  }, [authUser, navigate]);

  useEffect(() => {
    getAllDoctors();
  }, []);

  useEffect(() => {
    if (isSelectedDoctor) {
      getAvailableTimeslots(isSelectedDoctor);
    }
  }, [isSelectedDoctor]);

  const selectedSchedule = Array.isArray(availableTimeslots)
    ? availableTimeslots.find((item) => item.date === selectedDate)
    : null;
  console.log("selectedSchedule", selectedSchedule);
  const timeslots = selectedSchedule?.timeslots || [];
  console.log("timeslots", timeslots);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isSelectedDoctor || !selectedDate || !bookingData.descriptions) {
      alert("Vui lòng điền đầy đủ thông tin trước khi đặt lịch");
      return;
    }
    const selectedTimeslot = timeslots.find(
      (slot) => slot.timeslot_id === bookingData.timeslot_id
    );
    if (!selectedTimeslot) {
      alert("Vui lòng chọn một khung giờ hợp lệ");
      return;
    }
    setBookingData({
      ...bookingData,
      doctor_id: isSelectedDoctor,
      appointment_time: selectedTimeslot.time,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    const res = await axios.post(
      "http://localhost:3000/v1/appointments",
      bookingData,
      {
        headers: {
          "Content-Type": "application/json",
          "x-access-token": localStorage.getItem("x-access-token"),
        },
        withCredentials: false,
      }
    );

    if (res.data.success) {
      alert("Đặt lịch khám thành công");
      navigate("/");
    }
  };
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <BookingCard
        bookingData={bookingData}
        setBookingData={setBookingData}
        authUser={authUser}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        doctors={doctors}
        isSelectedDoctor={isSelectedDoctor}
        setIsSelectedDoctor={setIsSelectedDoctor}
        timeslots={timeslots}
        onSubmit={handleSubmit}
      />
    </div>
  );
};
export default BookingPage;
