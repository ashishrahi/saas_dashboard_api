import "./config/loadEnv";
import connectDB from "./config/db";
import app from "./app";

const PORT = process.env.PORT || 5000;

let server: any;

// Global handlers
process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION 💥", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("UNHANDLED REJECTION 💥", reason);
});

// Start server
(async () => {
  try {
    await connectDB();

    server = app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (error) {
    console.error("Startup failed ❌", error);
  }
})();

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received");
  server?.close(() => {
    console.log("Process terminated");
  });
});

process.on("SIGINT", () => {
  console.log("SIGINT received");
  server?.close(() => {
    console.log("Process terminated");
  });
});