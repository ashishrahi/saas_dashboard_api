import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import userRoutes from "./api/v1/routes/userRoutes";
import authRoutes from "./api/v1/routes/authRoutes";
import categoriesRoutes from "./api/v1/routes/categoriesRoutes";
import featuresRoutes from "./api/v1/routes/featureRoutes";
import plansRoutes from "./api/v1/routes/plansRoutes";
import contactRoutes from "./api/v1/routes/contactRoutes";

import { errorHandler } from "./middleware/errorHandler";
const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000","http://localhost:5173","https://zana-dashboard-8r6n.vercel.app","https://zana-dashboard-5qzpid8xl-ashishrahis-projects.vercel.app"],
    credentials: true,
  })
);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Routes
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/admin", authRoutes);
app.use("/api/v1/categories", categoriesRoutes);
app.use("/api/v1/features", featuresRoutes);
app.use("/api/v1/plans", plansRoutes);
app.use("/api/v1/contacts", contactRoutes);


app.use(errorHandler);


export default app;
