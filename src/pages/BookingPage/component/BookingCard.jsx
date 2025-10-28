import React from "react";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Button } from "../../../components/ui/button";
import { Phone } from "lucide-react";

const BookingCard = ({
  bookingData,
  setBookingData,
  authUser,
  doctors,
  selectedDate,
  setSelectedDate,
  isSelectedDoctor,
  setIsSelectedDoctor,
  timeslots,
  onSubmit,
}) => {
  console.log("BookingCard - bookingData", bookingData);
  return (
    <div className="w-full flex flex-col items-center justify-center py-12 bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-10 flex flex-col gap-8 border border-blue-200">
        <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">
          Đăng ký khám bệnh
        </h1>

        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          onSubmit={onSubmit}
        >
          <div className="flex flex-col gap-6">
            <h2 className="text-xl font-semibold text-blue-600 mb-2">
              Thông tin khách hàng
            </h2>
            <div>
              <Label htmlFor="username">Tên khách hàng</Label>
              <Input
                id="username"
                className="mt-1"
                placeholder="Nhập tên khách hàng"
                value={authUser ? authUser.first_name : bookingData.username}
                onChange={(e) =>
                  setBookingData({ ...bookingData, username: e.target.value })
                }
                required
              />
            </div>

            <div>
              <Label htmlFor="birthday">Ngày sinh</Label>
              <Input
                id="birthday"
                type="date"
                className="mt-1"
                value={authUser ? authUser.birthday : bookingData.birthday}
                onChange={(e) =>
                  setBookingData({ ...bookingData, birthday: e.target.value })
                }
                required
              />
            </div>
          </div>

          {/* Thông tin đặt lịch */}
          <div className="flex flex-col gap-6">
            <h2 className="text-xl font-semibold text-blue-600 mb-2">
              Thông tin đặt lịch
            </h2>
            <div>
              <Label htmlFor="doctor-select">Chọn bác sĩ</Label>
              <select
                id="doctor-select"
                className="w-full p-3 rounded-lg border mt-1"
                value={isSelectedDoctor || ""}
                onChange={(e) => setIsSelectedDoctor(e.target.value)}
                required
              >
                <option value="" disabled>
                  -- Chọn bác sĩ --
                </option>
                {doctors.map((doctor) => (
                  <option key={doctor.doctor_id} value={doctor.doctor_id}>
                    {doctor.first_name} {doctor.last_name} - {doctor.bio} -{" "}
                    {doctor.experience_year} năm kinh nghiệm
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="date">Chọn ngày khám</Label>
              <Input
                id="date"
                type="date"
                className="mt-1"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="descriptions">Mô tả triệu chứng</Label>
              <textarea
                id="descriptions"
                className="mt-1 border border-gray-300"
                value={bookingData.descriptions}
                onChange={(e) =>
                  setBookingData({
                    ...bookingData,
                    descriptions: e.target.value,
                  })
                }
                required
              />
            </div>
          </div>

          <div className="md:col-span-2 w-full flex flex-col gap-6">
            <Label>Chọn khung giờ</Label>
            <div className="p-4 rounded-lg bg-white shadow mt-2 w-full">
              <div className="flex w-full gap-8">
                {/* Buổi sáng */}
                <div>
                  <h3 className="font-semibold text-blue-600 mb-2">
                    Buổi sáng
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {[
                      "08:00:00",
                      "08:30:00",
                      "09:00:00",
                      "09:30:00",
                      "10:00:00",
                      "10:30:00",
                      "11:00:00",
                    ].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        disabled={(
                          timeslots[0]?.appointment_times || []
                        ).includes(slot)}
                        className={`p-2 w-[90px] rounded-lg font-light border cursor-pointer transition
                          ${
                            bookingData.appointment_time === slot
                              ? "bg-blue-600 text-white border-blue-700"
                              : "bg-blue-100 text-blue-700 border-gray-400"
                          }
                          ${
                            (timeslots[0]?.appointment_times || []).includes(
                              slot
                            )
                              ? "opacity-50 cursor-not-allowed"
                              : "hover:bg-blue-200"
                          }`}
                        onClick={() =>
                          setBookingData({
                            ...bookingData,
                            appointment_time: slot,
                            timeslot_id: timeslots[0].timeslot_id,
                          })
                        }
                      >
                        {slot.slice(0, 5)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-blue-600 mb-2">
                    Buổi chiều
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {[
                      "13:00:00",
                      "13:30:00",
                      "14:00:00",
                      "14:30:00",
                      "15:00:00",
                      "15:30:00",
                      "16:00:00",
                    ].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        disabled={(
                          timeslots[1]?.appointment_times || []
                        ).includes(slot)}
                        className={`p-2 w-[90px] rounded-lg font-light border cursor-pointer transition
                          ${
                            bookingData.appointment_time === slot
                              ? "bg-blue-600 text-white border-blue-700"
                              : "bg-blue-100 text-blue-700 border-gray-400"
                          }
                          ${
                            (timeslots[1]?.appointment_times || []).includes(
                              slot
                            )
                              ? "opacity-50 cursor-not-allowed"
                              : "hover:bg-blue-200"
                          }`}
                        onClick={() =>
                          setBookingData({
                            ...bookingData,
                            appointment_time: slot,
                            timeslot_id: timeslots[1].timeslot_id,
                          })
                        }
                      >
                        {slot.slice(0, 5)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Thông báo đã chọn */}
              {bookingData.appointment_time && (
                <div className="mt-6 text-center text-blue-700 font-semibold">
                  Bạn đã chọn: <span className="underline">{selectedDate}</span>{" "}
                  lúc{" "}
                  <span className="underline">
                    {bookingData.appointment_time.slice(0, 5)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </form>

        <div className="flex justify-center mt-6">
          <Button
            onClick={onSubmit}
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow"
          >
            Xác nhận đặt lịch
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
