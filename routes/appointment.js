const express = require("express");
const pool = require("../db.js");

const {
  getAllAppointments,
  createAppointment,
  deleteAppointment,
  updateAppointment
} = require("../controllers/appointmentController.js");

const appointmentRouter = express.Router();

// APPOINTMENT APIs
appointmentRouter.get("/", getAllAppointments);

appointmentRouter.post("/", createAppointment);

appointmentRouter.delete("/:id", deleteAppointment);

appointmentRouter.put("/:id", updateAppointment);

module.exports = appointmentRouter;
