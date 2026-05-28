import React, { useState } from "react";

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [prescriptions, setPrescriptions] = useState([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [meridian, setMeridian] = useState("AM");

  // Predefined list of doctors with specializations
  const doctors = [
    { name: "Dr. Priya", specialization: "Child specialist" },
    { name: "Dr. Sanjana", specialization: "General Doctor" },
    { name: "Dr. Ravi", specialization: "Dentist" },
    { name: "Dr. Rahul", specialization: "Ortho" },
    { name: "Dr. Raj", specialization: "Neurologist" },
    { name: "Dr. Meera", specialization: "Psychiatrist" },
    { name: "Dr. Anil", specialization: "Gynecologist" },
    { name: "Dr. Suresh", specialization: "Cardiologist" },
    { name: "Dr. kamaraj", specialization: "Oncologist" },
    { name: "Dr. Kaviya", specialization: "ENT" },
    { name: "Dr. Pavitra", specialization: "Gastroenterologist" },
    { name: "Dr. Senthil", specialization: "Radiologist" },
    { name: "Dr. Maheshwari", specialization: "Dermatologist" }
  ];

  const handleBookAppointment = (e) => {
    e.preventDefault();
    if (selectedDoctor && date && time) {
      const formattedTime = `${time} ${meridian}`;
      setAppointments([...appointments, { doctor: selectedDoctor, date, time: formattedTime }]);
      alert("Appointment booked successfully!");
      setSelectedDoctor("");
      setDate("");
      setTime("");
      setMeridian("AM");
    } else {
      alert("Please select a doctor, date, and time.");
    }
  };
  const fetchPrescriptions = async () => {
    try {
      const response = await axios.get(`/api/prescriptions/${patientId}`);
      setPrescriptions(response.data);
      alert("Prescriptions loaded successfully!");
    } catch (error) {
      console.error("Error fetching prescriptions:", error);
      alert("Failed to load prescriptions.");
    }
  };  

  return (
    <div className="dashboard-container">
      <h2>Welcome to Your Patient Dashboard</h2>
      <p>Book an appointment with a doctor and manage your medical history.</p>

      {/* Appointment Booking Form */}
      <div className="appointment-form">
        <h3>Book an Appointment</h3>
        <form onSubmit={handleBookAppointment}>
          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            required
          >
            <option value="">Select a Doctor</option>
            {doctors.map((doc, index) => (
              <option key={index} value={`${doc.name} (${doc.specialization})`}>
                {doc.name} - {doc.specialization}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <div className="time-selector">
            <input
              type="number"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
              min="1"
              max="12"
            />
            <select value={meridian} onChange={(e) => setMeridian(e.target.value)}>
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
          <button type="submit">Book Appointment</button>
        </form>
      </div>

      {/* Appointment List */}
      <div className="appointments-list">
        <h3>Your Appointments</h3>
        {appointments.length > 0 ? (
          <ul>
            {appointments.map((appt, index) => (
              <li key={index}>
                <strong>{appt.doctor}</strong> - {appt.date} at {appt.time}
              </li>
            ))}
          </ul>
        ) : (
          <p>No appointments booked yet.</p>
        )}
      </div>
       {/* Prescriptions Section */}
       <div className="prescriptions-section">
        <h3>Your Prescriptions</h3>
        {prescriptions.length > 0 ? (
          prescriptions.map((p) => (
            <div key={p._id} className="prescription-card">
              <p><b>Diagnosis:</b> {p.diagnosis}</p>
              <p><b>Medicines:</b> {p.medicines.join(', ')}</p>
              <p><b>Notes:</b> {p.notes}</p>
              <p><i>Date: {new Date(p.date).toLocaleDateString()}</i></p>
            </div>
          ))
        ) : (
          <p>No prescriptions available.</p>
        )}
      </div>
    </div>
  );
};
export default PatientDashboard;
