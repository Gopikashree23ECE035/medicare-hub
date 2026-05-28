import React, { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import PrescriptionForm from "./PrescriptionForm";

const socket = io("http://localhost:5001"); // Connect to WebSocket backend

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);

  // Fetch doctor's appointments
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await axios.get("http://localhost:5001/api/doctor/appointments", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setAppointments(response.data);
      } catch (error) {
        console.error("Error fetching appointments:", error);
      }
    };

    fetchAppointments();

    // Listen for real-time updates
    socket.on("newAppointment", (newAppointment) => {
      setAppointments((prevAppointments) => [...prevAppointments, newAppointment]);
    });

    return () => {
      socket.off("newAppointment"); // Cleanup listener
    };
  }, []);

  return (
    <div>
      <h2>Doctor Dashboard</h2>
      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        appointments.map((appointment) => (
          <div key={appointment._id} className="appointment-card">
            <h3>Patient: {appointment.patientName}</h3>
            <p><strong>Date:</strong> {new Date(appointment.date).toLocaleString()}</p>
            <PrescriptionForm appointmentId={appointment._id} />
          </div>
        ))
      )}
    </div>
  );
};

export default DoctorDashboard;
