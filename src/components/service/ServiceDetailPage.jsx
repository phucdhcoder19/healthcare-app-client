import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { services } from "../../data/servicesData";
import { ArrowLeft, CheckCircle, Clock, Info, Stethoscope } from "lucide-react";
import { AuthContext } from "../../../context/AuthContext";
const ServiceDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = services.find((s) => s.id === id);
  const { authUser } = useContext(AuthContext);
  if (!service) {
    return (
      <div className="text-center py-20 text-red-500 font-semibold">
        Dịch vụ không tồn tại.
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-6 border border-blue-100">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 mb-6 hover:underline"
        >
          <ArrowLeft className="mr-1" size={18} />
          Quay lại
        </button>

        {/* Banner & Title */}
        <div className="flex flex-col sm:flex-row gap-6 items-center">
          <img
            src={service.img}
            alt={service.title}
            className="w-40 h-40 object-cover rounded-lg border border-blue-200"
          />
          <div>
            <h1 className="text-3xl font-semibold text-blue-800">
              {service.title}
            </h1>
            <p className="text-gray-600 mt-2">{service.description}</p>
          </div>
        </div>

        {/* Section Info */}
        <div className="mt-6 space-y-6 text-gray-700 text-sm leading-relaxed">
          <div className="flex items-start gap-2">
            <Info className="text-blue-500 mt-1" />
            <p>
              <strong>Giới thiệu:</strong> Dịch vụ{" "}
              <strong>{service.title}</strong> được cung cấp bởi đội ngũ y bác
              sĩ giàu kinh nghiệm, trang thiết bị hiện đại và quy trình chuẩn
              quốc tế.
            </p>
          </div>

          <div className="flex items-start gap-2">
            <Stethoscope className="text-green-500 mt-1" />
            <p>
              <strong>Quy trình khám:</strong> Bệnh nhân sẽ được tiếp đón, hướng
              dẫn kiểm tra sơ bộ, sau đó bác sĩ tư vấn và thực hiện các bước
              kiểm tra chuyên sâu tùy theo tình trạng sức khỏe.
            </p>
          </div>

          <div className="flex items-start gap-2">
            <Clock className="text-yellow-500 mt-1" />
            <p>
              <strong>Thời gian phục vụ:</strong> Thứ 2 - Chủ nhật, từ{" "}
              <strong>07:00</strong> đến <strong>20:00</strong>.
            </p>
          </div>

          <div className="flex items-start gap-2">
            <CheckCircle className="text-emerald-500 mt-1" />
            <p>
              <strong>Lưu ý:</strong> Để đảm bảo chất lượng dịch vụ, vui lòng{" "}
              <span className="font-medium text-blue-700">
                đặt lịch hẹn trước
              </span>{" "}
              qua hệ thống của chúng tôi.
            </p>
          </div>
        </div>

        {/* CTA */}
        {authUser ? (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => navigate("/booking")}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium shadow-md"
            >
              📅 Đặt lịch khám ngay
            </button>
          </div>
        ) : (
          <div className="mt-8 text-center">
            <p className="text-red-500 font-semibold mb-4">
              Bạn cần đăng nhập để đặt lịch khám.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium shadow-md"
            >
              Đăng nhập
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceDetailPage;
