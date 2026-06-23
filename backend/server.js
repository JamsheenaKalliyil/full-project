const express=require('express');
const connectDB = require('./db/connectDB');
const router = require('./routes');
const cors = require("cors");
const errorHandler = require('./middlewares/errorhandler');
require("dotenv").config();
const app=express();

app.use(express.json())
connectDB();
app.use(cors({
  origine:" http://localhost:5173/",
  credentials:true,
  optionsSuccessStatus:200
}));
app.use(router)
app.use(errorHandler)
app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.listen(3000,()=>{
    console.log("server running")
})