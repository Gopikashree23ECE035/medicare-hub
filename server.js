require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const prescriptionRoutes = require("./routes/PrescriptionRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const http = require("http");  // Required for WebSocket
const { Server } = require("socket.io"); // Import Socket.io

const app = express();
const server = http.createServer(app); // Create HTTP server
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "*",
    methods: ["GET", "POST"],
  },
});

// 🔹 MongoDB Connection
connectDB()
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1);
  });

// 🔹 Middleware
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json());
app.use(morgan("dev"));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "⚠️ Too many requests, please try again later.",
});
app.use("/api", limiter);

// 🔹 Routes
app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/appointments", prescriptionRoutes);
app.use("/api/doctor", doctorRoutes);

// 🔹 WebSocket Connection (Real-time updates)
io.on("connection", (socket) => {
  console.log("🔗 A doctor connected via WebSocket");

  socket.on("disconnect", () => {
    console.log("❌ Doctor disconnected");
  });
});

// 🔹 Function to notify doctors about new appointments
const notifyDoctors = (appointment) => {
  io.emit("newAppointment", appointment); // Send to all connected clients
};

// 🔹 Modify Appointment Booking API to Trigger Socket.io
app.post("/api/appointments", async (req, res) => {
  try {
    const { patientId, doctorId, date } = req.body;

    const newAppointment = new Appointment({ patient: patientId, doctor: doctorId, date });
    await newAppointment.save();

    notifyDoctors(newAppointment); // Send real-time update to doctors

    res.status(201).json(newAppointment);
  } catch (error) {
    res.status(500).json({ message: "Error booking appointment" });
  }
});

// 🔹 Health Check Route
app.get("/", (req, res) => {
  res.send("✅ Medicare Hub Backend Running...");
});

// 🔹 Error Handling
process.on("uncaughtException", (err) => {
  console.error("🔥 Uncaught Exception:", err);
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("🚨 Unhandled Promise Rejection:", reason);
});

// 🔹 Start Server
const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
