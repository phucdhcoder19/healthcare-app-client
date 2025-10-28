import { useContext, useState } from "react";
import { CycleContext } from "../../../context/CycleContext";
import { addMonths, subMonths } from "date-fns";
import { useEffect } from "react";
import CalendarHeader from "./component/CalendarHeader";
import CalendarGrid from "./component/CalendarGrid";
import { convertCycleToDays } from "../../utils/convertCycleToDays";
import { useNavigate } from 'react-router-dom';
import { AuthContext } from "../../../context/AuthContext";
const CyclePage = () => {
  const { authUser } = useContext(AuthContext);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const navigate = useNavigate();
  useEffect(() => {
    if (!authUser) {
      navigate('/login');
    }
  }, [authUser, navigate]); 
  const {
    lastPeriodDate,
    setLastPeriodDate,
    cycleLength,
    setCycleLength,
    periodLength,
    setPeriodLength,
    pillTime,
    setPillTime,
    calculateCycle,
    calculatedCycle
  } = useContext(CycleContext);
  const cycleDays = calculatedCycle ? convertCycleToDays(calculatedCycle) : [];
  const handleCaculate = async () => {
    const result = await calculateCycle(); // chờ tính toán xong
    if (result) {
      const cycleDays = convertCycleToDays(result);
      navigate('/cycle-result', {
        state: {
          currentMonth,
          calculatedCycle: result,
          cycleDays,
        },
      });
    }
  };
  return (
    <div className="bg-white border-2 grid grid-cols-[30%_70%] p-32 shadow-xl rounded-xl">
      <div className="flex flex-col bg-red-50 items-center py-32 px-8">
        <h2 className="font-medium text-3xl text-rose-400">Công cụ tính ngày rụng trứng</h2>
        <p className="font-light text-sm mt-4">Khám phá công cụ tính ngày rụng trứng online chính xác và tiện lợi, xem chu kỳ kinh nguyệt và ngày an toàn, giúp bạn lên kế hoạch mang thai hiệu quả.</p>
        <p className="font-light text-sm mt-4">Thông tin được kiểm chứng bởi</p>
        <p className="font-bold text-blue-400">Bác sĩ Trương Vĩnh Thái</p>
        <img className="w-full" src="https://www.medigoapp.com/assets/images-html/safe-day-tool/safe-day-bg.png" alt="" />
      </div>
      <div className="bg-slate-200/5 border-2 shadow-xl px-32 py-12 flex flex-col items-center">
        <h2 className="font-medium text-2xl">Nhập thông tin của bạn</h2>
        <div className="flex flex-col items-center gap-4 mt-2 border border-rose-300 p-4
        rounded-lg hover:bg-rose-50 transition-all duration-300">
          <img className="w-[50px]" src="https://www.medigoapp.com/assets/images-html/due_date_method_1.png" alt="" />
          <h2 className="font-medium text-rose-400">Chu kì kinh nghuyệt đều đặn</h2>
        </div>
        <div className="flex flex-col items-start w-full mt-16 gap-6">
          <div className="flex flex-col">
            <label className="font-medium text-lg" htmlFor="firstday">Ngày đầu tiên của kỳ kinh nguyệt gần nhất</label>
            <input onChange={(e) => setLastPeriodDate(e.target.value)} value={lastPeriodDate}
              className="border-2 p-2 rounded-lg w-[500px]" type="date" id="lastPeriodDate" />
          </div>
          <div className="flex flex-col">
            <label className="font-medium text-lg" htmlFor="firstday">Độ dài chu kỳ kinh của bạn *</label>
            <input onChange={(e) => setCycleLength(e.target.value)} value={cycleLength}
              className="border-2 p-2 rounded-lg w-[500px]" type="number" id="cycleLength" />
          </div>
          <div className="flex flex-col">
            <label className="font-medium text-lg" htmlFor="firstday">Số ngày hành kinh *</label>
            <input onChange={(e) => setPeriodLength(e.target.value)} value={periodLength}
              className="border-2 p-2 rounded-lg w-[500px]" type="number" id="periodLength" />
          </div>
          <div className="flex flex-col">
            <label className="font-medium text-lg" htmlFor="firstday">Giờ uống thuốc *</label>
            <input onChange={(e) => setPillTime(e.target.value)} value={pillTime}
              className="border-2 p-2 rounded-lg w-[500px]" type="time" id="pillTime" />
          </div>
        </div>
        <button onClick={handleCaculate} className="bg-rose-400 text-white py-2 px-4 rounded-lg hover:bg-rose-500 transition-all duration-300 mt-8">Tính chỉ số ngay</button>
      </div>
    </div>
  );
}




export default CyclePage