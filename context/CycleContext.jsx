import { createContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useEffect } from "react";
axios.defaults.baseURL = "http://localhost:3000";
export const CycleContext = createContext();
export const CycleProvider = ({ children }) => {
  const [lastPeriodDate, setLastPeriodDate] = useState('');
  const [cycleLength, setCycleLength] = useState('');
  const [periodLength, setPeriodLength] = useState('');
  const [pillTime, setPillTime] = useState('');
  const [calculatedCycle, setCalculatedCycle] = useState(null);
  const calculateCycle = async () => {
    try {
      if (!lastPeriodDate || !cycleLength || !periodLength || !pillTime) {
        toast.error('Please fill in all fields');
        return;
      }
      const token = localStorage.getItem("x-access-token");
      const lastPeriod = new Date(lastPeriodDate);
      const res = await axios.post('v1/cycle/', {
        lastPeriodDate: lastPeriod,
        cycleLength: Number(cycleLength),
        periodLength: Number(periodLength),
        pillTime: pillTime
      }, {
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token
        }
      });
      console.log('Cycle calculation result:', res.data.cycle);
      setCalculatedCycle(res.data.cycle);
      return res.data.cycle;
    } catch (error) {
      console.error('Error calculating cycle:', error);
      toast.error('Failed to calculate cycle. Please try again.');
      return;

    }
    // Logic to calculate ovulation date based on the inputs
    console.log(lastPeriodDate, cycleLength, periodLength, pillTime);
    // You can add more logic here to calculate and return the ovulation date
  };
  const value = {
    lastPeriodDate,
    setLastPeriodDate,
    cycleLength,
    setCycleLength,
    periodLength,
    setPeriodLength,
    pillTime,
    setPillTime,
    calculateCycle,
    calculatedCycle,
  };

  return (
    <CycleContext.Provider value={value}>
      {children}
    </CycleContext.Provider>
  );
}
