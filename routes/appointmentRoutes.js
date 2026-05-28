const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment"); // Ensure model is correct
const authMiddleware = require("../middleware/authMiddleware"); // Authentication

// Get appointments for a doctor
router.get("/doctor/appointments", authMiddleware, async (req, res) => {
  try {
    const doctorId = req.user.id; // Ensure the doctor is authenticated
    const appointments = await Appointment.find({ doctor: doctorId }).populate("patient", "name");
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching appointments" });
  }
});
// Get all appointments for a specific doctor
router.get("/doctor/appointments/:doctorName", async (req, res) => {
  try {
    const { doctorName } = req.params;
    const appointments = await Appointment.find({ doctor: doctorName });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
});


// Save prescription details
router.post("/:appointmentId/prescription", authMiddleware, async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { prescription } = req.body;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    appointment.prescription = prescription;
    await appointment.save();

    res.json({ message: "Prescription saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error saving prescription" });
  }
});

module.exports = router;
