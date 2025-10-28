import React, { useContext, useEffect } from "react";
import { Container, Typography, Button, Box, Grid } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import ServicesSection from "../components/service/ServicesSection.jsx";
import { AuthContext } from "../../context/AuthContext.jsx";
import {
  CalendarCheck,
  Search,
  CalendarHeart,
  CalendarDays,
} from "lucide-react";
import SpecialOffersSection from "../components/SpecialOffersSection.jsx";
import ExpressCheckupSection from "../components/ExpressCheckupSection.jsx";
import FadeInOnScroll from "../components/FadeInOnScroll.jsx";

function Home() {
  const { authUser } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authUser) {
      navigate("/login");
      return;
    }
    if (authUser.role === "doctor") {
      navigate("/doctor-dashboard");
    }
  }, [authUser, navigate]);

  return (
    <>
      <FadeInOnScroll>
        <section className="relative bg-blue-600 text-black py-16 md:py-24">
          <div className="flex">
            <div className="container flex flex-col ml-[50px] gap-6">
              <h1 className="md:text-4xl text-white font-bold tracking-tight">
                Trung tâm chăm sóc sức khỏe
              </h1>
              <div className="flex flex-col">
                <Search className="absolute z-40 mt-[5px] text-gray-400 text-xs" />
                <input
                  placeholder="Tìm kiếm..."
                  className="relative p-[5px] pl-[25px] border-[2px] w-[500px] rounded-lg "
                />
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="bg-blue-500 border border-transparent hover:border-white flex items-center py-2 px-2 rounded-md gap-2">
                  <CalendarHeart className="text-pink-300" />
                  <Link to="/cycle" className="text-white text-base">
                    Tính chu kỳ
                  </Link>
                </button>

                <button className="bg-blue-500 border border-transparent hover:border-white flex items-center py-2 px-2 rounded-md gap-2">
                  <CalendarCheck className="text-lime-400" />
                  <Link to="/booking" className="text-white text-base">
                    Đặt lịch tư vấn
                  </Link>
                </button>

                <button className="bg-blue-500 flex items-center py-2 px-2 rounded-md gap-2">
                  <CalendarDays className="text-yellow-300" />
                  <Link to="/booked" className="text-white text-base">
                    Lịch đã đặt
                  </Link>
                </button>
              </div>
            </div>
            <div className="w-full">
              <img
                src="https://cdn.diag.vn/2025/04/0df4365c-website-home-page-banner-nipt-01-2.png"
                alt=""
              />
            </div>
          </div>
        </section>
      </FadeInOnScroll>

      <FadeInOnScroll>
        <ServicesSection />
      </FadeInOnScroll>

      <FadeInOnScroll delay={0.2}>
        <SpecialOffersSection />
      </FadeInOnScroll>

      <FadeInOnScroll delay={0.4}>
        <ExpressCheckupSection />
      </FadeInOnScroll>
    </>
  );
}

export default Home;
