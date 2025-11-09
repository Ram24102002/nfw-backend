import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";
import foodRoutes from "./routes/foodRoutes.js"; // ✅ correct

dotenv.config();

// Connect DB
connectDB();

const app = express();
app.use(cors());
app.use(bodyParser.json());


// app.get("/ping", (req, res) => {
//   res.status(200).send("pong");
// });


// Routes
app.use("/api/contact", contactRoutes);
app.use("/api/food-donations", foodRoutes);

app.get("/", (req, res) => {
  res.send("🌍 No Food Waste API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
