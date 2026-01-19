const express = require("express");
const appointmentRouter = require("./routes/appointmentRouter.js");
const userRouter = require("./routes/userRoutes.js");
require('dotenv').config(); 

const app = express();
app.use(express.json());

// APIs
app.use('/appointments', appointmentRouter);
app.use('/users', userRouter);

// Server Start
app.listen(5000, () => {
  console.log("GIRGITTON 5000-portda ishlayapti...");
});