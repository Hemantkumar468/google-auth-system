const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors({
  origin: ["http://localhost:3000", "https://google-auth-system-rmra.vercel.app"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json());

connectDB();

app.use("/auth", authRoutes);

app.get("/", (req,res)=>{
  res.send("API running");
});

const PORT = 5000;

app.listen(PORT, ()=>{
  console.log(`Server running on ${PORT}`);
});