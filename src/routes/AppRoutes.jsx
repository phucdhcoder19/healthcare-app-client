import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import AuthPage from "../pages/AuthPage/AuthPage";
import BookingPage from "../pages/BookingPage/BookingPage";
import ServiceDetailPage from "../components/service/ServiceDetailPage";
import CyclePage from "../pages/CyclePage/CyclePage";
import CycleResult from "../pages/CyclePage/component/CycleResult";
import DoctorDashboard from "../pages/DoctorPage/DoctorDashboard";
import MainLayout from "../layouts/MainLayout";
import AOS from "aos";
import "aos/dist/aos.css";
import ProfilePage from "../pages/ProfilePage";
import BookedPage from "../pages/BookedPage/BookedPage";
const AppRoutes = () => (
  AOS.init({
    duration: 1000,
    once: true,
  }),
  (
    <Routes>
      {/* Các route dùng chung MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/services/:id" element={<ServiceDetailPage />} />
        <Route path="/cycle" element={<CyclePage />} />
        <Route path="/cycle-result" element={<CycleResult />} />
        <Route path="/user-profile" element={<ProfilePage />} />
        <Route path="/booked" element={<BookedPage />} />
      </Route>

      {/* Route KHÔNG dùng MainLayout */}
      <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
    </Routes>
  )
);

export default AppRoutes;
