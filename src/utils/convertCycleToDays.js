import { eachDayOfInterval, format } from "date-fns";

// Helper để chuyển khoảng ngày sang mảng
const rangeToArray = (range, type) => {
  if (!range?.start || !range?.end) return [];
  const days = eachDayOfInterval({
    start: new Date(range.start),
    end: new Date(range.end),
  });

  return days.map(day => ({
    date: format(day, 'yyyy-MM-dd'),
    type
  }));
};

export const convertCycleToDays = (cycle) => {
  const menstrualDays = rangeToArray(cycle.periodRange, 'menstrual');
  const ovulationDays = rangeToArray(cycle.ovulationRange, 'ovulation');
  const fertileDays = rangeToArray(cycle.fertilityWindow, 'fertile');

  // Gộp lại và loại trùng
  const allDaysMap = new Map();

  [...menstrualDays, ...ovulationDays, ...fertileDays].forEach(day => {
    allDaysMap.set(day.date, day); // Nếu trùng ngày → ghi đè
  });

  return Array.from(allDaysMap.values());
};
