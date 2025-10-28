import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Instagram, PhoneIncoming, Twitter } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function getInitials(name) {
  if (!name) return "?";

  const parts = name.trim().split(" ");

  if (parts.length === 1) {
    return parts[0][0].toUpperCase();
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const Header = () => {
  const { authUser, logout } = useContext(AuthContext);
  console.log("authUser", authUser);
  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Đăng xuất thành công");
    } catch (error) {
      toast.error("Đăng xuất thất bại");
      console.error("Logout failed", error);
    }
  };
  const navigate = useNavigate();
  return (
    <header className="bg-blue-600 text-white shadow-md sticky top-0 z-50 flex flex-col justify-center">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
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
            <Link to="/booked" className="">
              Lịch đã đặt
            </Link>
          )}
          {authUser && authUser.role === "doctor" && (
            <Link to="/admin" className="">
              Quản lý
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {authUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 focus:outline-none">
                  <span className="hidden md:block text-sm font-medium text-foreground">
                    {authUser.first_name}
                  </span>
                  <Avatar className="h-10 w-10">
                    {authUser.avatarUrl ? (
                      <AvatarImage
                        src={authUser.avatarUrl}
                        alt={authUser.first_name}
                      />
                    ) : (
                      <AvatarFallback className="bg-sky-400 text-primary font-semibold">
                        {getInitials(authUser.first_name)}
                      </AvatarFallback>
                    )}
                  </Avatar>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => navigate("/user-profile")}>
                  Thông tin
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login?state=Login" className=" hover:text-blue-600">
                Đăng nhập
              </Link>

              <Link
                to="/login?state=Signup"
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Đăng ký
              </Link>
            </div>
          )}
        </div>
      </div>
      <div className="bg-white h-[50px] flex flex-col justify-center"></div>
    </header>
  );
};
const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Logo + Slogan */}
        <div className="flex flex-col items-start gap-1">
          <h2 className="text-lg font-bold">Healthcare</h2>
          <p className="text-sm text-blue-100">Chăm sóc sức khỏe cho mọi nhà</p>
        </div>

        {/* Social */}
        <div className="flex flex-col items-center gap-2">
          <span className="font-semibold text-sm">Kết nối với chúng tôi</span>
          <div className="flex gap-3 text-white">
            <a href="#" className="hover:text-blue-300 transition">
              Facebook
            </a>
            <a href="#" className="hover:text-blue-300 transition">
              Twitter
            </a>
            <a href="#" className="hover:text-blue-300 transition">
              Instagram
            </a>
          </div>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center md:items-end gap-1">
          <span className="font-semibold text-sm">Liên hệ</span>
          <a href="tel:19001234" className="text-sm hover:text-blue-300">
            Hotline: 1900 1234
          </a>
          <a
            href="mailto:info@healthcare.vn"
            className="text-sm hover:text-blue-300"
          >
            Email: info@healthcare.vn
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-blue-400 mt-6 pt-4 text-center text-xs text-blue-100">
        © {new Date().getFullYear()} Healthcare. All rights reserved. | Made
        with <span className="text-red-400">❤️</span> by{" "}
        <strong>Your Name</strong>
      </div>
    </footer>
  );
};
const MainLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;
