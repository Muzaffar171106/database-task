const pool = require("../db.js");

// PATIENT CREATE APPOINTMENT
exports.createAppointment = async (req, res) => {
  try {
    const patient_id = req.user.id; // <-- MUHIM
    const { doctor_id, appointment_date } = req.body;

    if (!doctor_id || !appointment_date) {
      return res.status(400).json({ message: "doctor_id va appointment_date majburiy" });
    }

    // (ixtiyoriy) doctor_id roli doctor ekanini tekshirish
    const docCheck = await pool.query("SELECT id, role FROM users WHERE id=$1", [doctor_id]);
    if (docCheck.rowCount === 0 || docCheck.rows[0].role !== "doctor") {
      return res.status(400).json({ message: "doctor_id noto'g'ri (doctor emas)" });
    }

    const result = await pool.query(
      `
      INSERT INTO appointments (doctor_id, patient_id, appointment_date, status)
      VALUES ($1, $2, $3, 'pending')
      RETURNING *
      `,
      [doctor_id, patient_id, appointment_date]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Serverda xatolik" });
  }
};
