const pool = require("../db.js");

exports.getAllElements = (tableName) => {
  return async (req, res) => {
    try {
      console.log("AUTHENTICATION dan o'tgan user: ", req.user)
      const result = await pool.query(`select * from ${tableName}`);
      res.status(200).json(result.rows);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "HIHIHIH" });
    }
  };
};