import React, { useContext } from "react";
import { AuthContext } from "../../../../context/AuthContext";
import { Mail, Phone, Stethoscope, Calendar, Info } from "lucide-react";

const DoctorProfile = () => {
  const { authUser } = useContext(AuthContext);

  if (!authUser)
    return (
      <div className="text-center text-red-500 font-semibold">
        Không tìm thấy thông tin bác sĩ.
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border p-8 transition-all">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        Hồ sơ bác sĩ
      </h2>

      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Avatar & Name */}
        <div className="flex flex-col items-center">
          <img
            src={
              authUser.avatar ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt="Doctor Avatar"
            className="w-28 h-28 rounded-full border-4 border-blue-300 shadow"
          />
          <h3 className="mt-4 text-xl font-semibold text-blue-800">
            {authUser.first_name} {authUser.last_name}
          </h3>
          <p className="text-sm text-gray-500 italic">Bác sĩ chuyên khoa</p>
        </div>

        {/* Thông tin chi tiết */}
        <div className="flex-1 space-y-3 text-gray-700">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-500" />
            <span>Email:</span>
            <strong>{authUser.email}</strong>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-green-500" />
            <span>Điện thoại:</span>
            <strong>{authUser.phone}</strong>
          </div>
          <div className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-purple-500" />
            <span>Chuyên môn:</span>
            <strong>{authUser.specialty || "Chưa cập nhật"}</strong>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-orange-500" />
            <span>Kinh nghiệm:</span>
            <strong>{authUser.experience_year || 0} năm</strong>
          </div>
          <div className="flex items-start gap-2">
            <Info className="w-5 h-5 text-gray-500 mt-1" />
            <span>Giới thiệu:</span>
            <p className="text-sm">{authUser.bio || "Chưa cập nhật"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
