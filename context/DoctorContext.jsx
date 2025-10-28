import { createContext, useContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { AuthContext } from "./AuthContext";
axios.defaults.baseURL = "http://localhost:3000";
export const DoctorContext = createContext();

export const DoctorProvider = ({ children }) => {
  console.log("axios.defaults.baseURL", axios.defaults.baseURL);
  const { authUser, token } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const [availableTimeslots, setAvailableTimeslots] = useState(false);
  const getAllDoctors = async () => {
    try {
      const res = await axios.get("v1/doctors");
      console.log("getAllDoctors doctorContext res", res);
      setDoctors(res.data.listAllDoctors);
    } catch (error) {
      toast.error("Failed to fetch doctors");
      console.error(error);
    }
  };

  const getAvailableTimeslots = async (doctorId) => {
    try {
      const res = await axios.get(`v1/doctors/${doctorId}/available-timeslots`);
      console.log("getAvailableTimeslots doctorContext res", res);
      console.log(
        "getAvailableTimeslots doctorContext res.data.doctor",
        res.data.data.schedules
      );
      setAvailableTimeslots(res.data.data.schedules);
    } catch (error) {
      console.error(error);
    }
  };

  const getAllAppointments = async (DR000005) => {
    try {
      const res = await axios.get(`v1/doctors/${DR000005}/appointments`, {
        headers: {
          "x-access-token": token,
        },
        withCredentials: true,
      });
      console.log("getAllAppointments doctorContext res", res);
      if (res.data.success) {
        console.log(
          "getAllAppointments doctorContext res.data.data",
          res.data.data
        );
        return res.data.data;
      }
      return;
    } catch (error) {
      console.error(error);
    }
  };
  const value = {
    doctors,
    doctor,
    setDoctors,
    setDoctor,
    getAllDoctors,
    availableTimeslots,
    getAvailableTimeslots,
    getAllAppointments,
  };

  return (
    <DoctorContext.Provider value={value}>{children}</DoctorContext.Provider>
  );
};
