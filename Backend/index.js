
// ==========================================
// 1. LOAD ENVIRONMENT VARIABLES
// ==========================================
const dotenv = require("dotenv");
dotenv.config();

// ==========================================
// 2. IMPORT MODULES
// ==========================================
const express = require("express");
const cors = require("cors");
const path = require("path");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/connect.js");

// ==========================================
// 3. INITIALIZE APPLICATION
// ==========================================
const app = express();

const PORT = process.env.PORT || 7000;

// ==========================================
// 4. MIDDLEWARE
// ==========================================
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(cookieParser());

// ==========================================
// 5. STATIC FILES
// ==========================================
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ==========================================
// 6. API ROUTES
// ==========================================
app.use("/api/user", require("./routes/userRoutes.js"));
app.use("/api/admin", require("./routes/adminRoutes.js"));
app.use("/api/owner", require("./routes/ownerRoutes.js"));

// ==========================================
// 7. HEALTH CHECK
// ==========================================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "House Rent Backend API is running!",
    port: PORT,
  });
});

// ==========================================
// 8. START SERVER
// ==========================================
const startServer = async () => {
  try {
    console.log("------------------------------------");
    console.log("Starting House Rent Backend...");
    console.log("------------------------------------");

    // Connect MongoDB before starting Express
    await connectDB();

    app.listen(PORT, () => {
      console.log("------------------------------------");
      console.log("House Rent Backend Started!");
      console.log(`Server URL: http://localhost:${PORT}`);
      console.log(`API User: http://localhost:${PORT}/api/user`);
      console.log(`API Admin: http://localhost:${PORT}/api/admin`);
      console.log(`API Owner: http://localhost:${PORT}/api/owner`);
      console.log("------------------------------------");
    });

  } catch (error) {
    console.error("------------------------------------");
    console.error("BACKEND STARTUP FAILED!");
    console.error(error.message);
    console.error("------------------------------------");

    process.exit(1);
  }
};

// ==========================================
// 9. EXECUTE SERVER
// ==========================================
startServer();
