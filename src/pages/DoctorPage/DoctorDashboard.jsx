import {
  AlignRight,
  BellPlus,
  CalendarHeart,
  Home,
  Instagram,
  LayoutDashboard,
  Link,
  Mail,
  PhoneIncoming,
  Twitter,
  UserPen,
} from "lucide-react";
import React, { useContext, useState } from "react";
import AppointmentContainer from "./components/AppointmentContainer";
import { AuthContext } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import DoctorProfile from "./components/DoctorProfile";
import AppointmentStatsChart from "./components/AppointmentStatsChart";
const DoctorDashBoard = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { authUser, logout } = useContext(AuthContext);
  const [activePage, setActivePage] = useState("dashboard");
  const renderComponent = () => {
    switch (activePage) {
      case "dashboard":
        return <AppointmentStatsChart />;
      case "appointment":
        return <AppointmentContainer />;
      case "profile":
        return <DoctorProfile />;
      default:
        return <Home />;
    }
  };
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Đăng xuất thành công");
      navigate("/login");
    } catch (error) {
      toast.error("Đăng xuất thất bại");
      console.error("Logout failed", error);
    }
  };

  const Header = () => (
    <div className="flex items-center h-[50px] bg-blue-600 justify-between px-4 py-2shadow">
      <div className="flex items-center gap-2 text-white">
        <Link to="/" className="font-bold text-lg hidden md:inline-block">
          Healthcare
        </Link>
        <Instagram />
        <Twitter />
        <PhoneIncoming />
      </div>
      <nav className="flex text-lg items-center  gap-4">
        <Link to="/" className="hover:text-blue  ">
          Trang chủ
        </Link>
        <Link to="/booking" className="">
          Đặt lịch
        </Link>
        <Link to="/cycle" className="">
          Tính chu kỳ
        </Link>

        {authUser && authUser.role === "user" && (
          <Link to="/bookings" className="">
            Lịch đã đặt
          </Link>
        )}
        {authUser && authUser.role === "doctor" && (
          <Link to="/admin" className="">
            Quản lý
          </Link>
        )}
      </nav>
    </div>
  );
  return (
    <>
      <div className="grid grid-cols-[20%_80%]  bg-white h-[500px]">
        <div
          className="flex flex-col items-center bg-white border-2
       p-4 rounded-lg shadow"
        >
          <div className="flex flex-col items-center mb-4">
            <img
              className="w-[100px] h-[100px] rounded-full mb-4"
              src="data:image/jpeg;base64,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"
              alt=""
            />
            <h2 className="text-blue-600 text-xl font-medium">Hoang Phuc</h2>
            <hr className="w-full border-b border-blue-400" />
          </div>
          <div className="flex flex-col items-center gap-16 w-full mt-8">
            <div className="flex items-center gap-2 hover:text-blue-600 text-gray-600 w-[200px]">
              <LayoutDashboard />
              <p
                className="cursor-pointer font-bold"
                onClick={() => setActivePage("dashboard")}
              >
                Dashboard
              </p>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-600 text-gray-600 w-[200px]">
              <CalendarHeart />
              <p
                className="cursor-pointer font-bold"
                onClick={() => setActivePage("appointment")}
              >
                Appointment
              </p>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-600 text-gray-600 w-[200px]">
              <UserPen />
              <p
                className="cursor-pointer font-bold"
                onClick={() => setActivePage("profile")}
              >
                Profile
              </p>
            </div>
            <div
              className="flex items-center gap-2
          hover:text-blue-600
           text-gray-600 w-[200px]"
            >
              <LayoutDashboard />
              <p
                className="cursor-pointer font-bold"
                onClick={() => setActivePage("dashboard")}
              >
                Dashboard
              </p>
            </div>
          </div>
        </div>
        <div>
          <div className="flex bg-white border-2 p-8 rounded-lg shadow mb-6 justify-between">
            <h1 className="text-lg text-blue-500 font-semibold">
              Good morning Hoang Phuc
            </h1>
            <div className="flex items-center gap-4">
              <Mail />
              <BellPlus />
              <div className="relative">
                <button
                  onClick={() => setShowDropdown((prev) => !prev)}
                  className="p-2 rounded-full hover:bg-blue-200 transition"
                >
                  <AlignRight />
                </button>
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-10">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-blue-100 text-red-600"
                    >
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <input
                type="text"
                placeholder="Search"
                className="border border-gray-300 rounded-lg p-2"
              />
            </div>

            <div className="">{renderComponent()}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DoctorDashBoard;
