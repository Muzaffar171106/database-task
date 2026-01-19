exports.approveAppointment = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const { id } = req.params;

    // appointmentni topamiz
    const appt = await pool.query("SELECT * FROM appointments WHERE id=$1", [id]);
    if (appt.rowCount === 0) return res.status(404).json({ message: "Appointment topilmadi" });

    // ownership check
    if (appt.rows[0].doctor_id !== doctorId) {
      return res.status(403).json({ message: "Bu appointment sizniki emas" });
    }

    // status update
    const updated = await pool.query(
      "UPDATE appointments SET status='approved' WHERE id=$1 RETURNING *",
      [id]
    );

    res.json(updated.rows[0]);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
