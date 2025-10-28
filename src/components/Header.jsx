import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-sky-500/90 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">HealthCare</h1>
        <nav className="flex gap-4">
          <Link to="/" className="text-gray-700 hover:text-blue-500">Trang chủ</Link>
          <Link to="/booking" className="text-gray-700 hover:text-blue-500">Đặt lịch</Link>
          <Link to="/bookings" className="text-gray-700 hover:text-blue-500">Lịch đã đặt</Link>
          <Link to="/login" className="text-gray-700 hover:text-blue-500">Đăng nhập</Link>
        </nav>
      </div>
    </header>
  );
}
