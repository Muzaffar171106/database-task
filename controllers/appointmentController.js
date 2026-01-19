const pool = require("../db.js");
const { getAllElements } = require("./commonControllers.js");

// GET ALL APPOINTMENTS
exports.getAllAppointments = getAllElements("appointments");

// CREATE APPOINTMENT
exports.createAppointment = async (req, res) => {
  try {
    const { userId, date, time, description, status } = req.body;
    console.log(req.body);

    if (!userId || !date || !time) {
      return res.status(403).json({ message: "Majburiy maydonlar to‘ldirilmagan" });
    }

    const result = await pool.query(
      `
      INSERT INTO appointments (userId, date, time, description, status)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [userId, date, time, description || null, status || "pending"]
    );

    res.status(201).json(result.rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Serverda xatolik" });
  }
};

// DELETE APPOINTMENT
exports.deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM appointments WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Appointment topilmadi",
      });
    }

    res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE APPOINTMENT
exports.updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, date, time, description, status } = req.body;

    if (!userId || !date || !time || !status) {
      return res.status(403).json({ message: "Barcha majburiy fieldlar kerak" });
    }

    const result = await pool.query(
      `
      UPDATE appointments
      SET userId=$1,
          date=$2,
          time=$3,
          description=$4,
          status=$5
      WHERE id=$6
      RETURNING *
      `,
      [userId, date, time, description || null, status, id]
    );

    if (result.rowCount === 1) {
      res.status(200).json({
        success: true,
        data: result.rows,
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Invalid id",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
