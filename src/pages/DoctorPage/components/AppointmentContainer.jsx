import React, { useContext, useEffect, useState } from "react";
import AppointmentCard from "./AppointmentCard";
import axios from "axios";
import { DoctorContext } from "../../../../context/DoctorContext";

const AppointmentContainer = () => {
  const { getAllAppointments } = useContext(DoctorContext);
  const [appointments, setAppointments] = useState([]);
  useEffect(() => {
    const fetchAppointments = async () => {
      const data = await getAllAppointments("DR000005");
      console.log("Fetched appointments:", data);
      setAppointments(data || []);
    };
    fetchAppointments();
  }, [getAllAppointments]);

  return (
    <div className="overflow-x-auto p-4 h-[calc(100vh-200px)]">
      <h1 className="text-xl font-medium mb-8">Appointments</h1>
      {appointments && appointments.length > 0 ? (
        appointments.map((appointment) => (
          <AppointmentCard
            key={appointment.appointment_id}
            appointment={appointment}
          />
        ))
      ) : (
        <p>No appointments found.</p>
      )}
    </div>
  );
};

export default AppointmentContainer;
