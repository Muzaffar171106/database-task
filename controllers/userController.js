const pool = require("../db.js");
const { getAllElements } = require("./commonControllers.js");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken')

exports.getAllUsers = getAllElements("users");

exports.getOneUser = async (sorov, javob) => {
  try {
    const { id } = sorov.params;
    const result = await pool.query(`SELECT * FROM users where id = ${id}`);
    if (result.rowCount === 0) {
      javob.status(404).json({ message: "Bunday user topilmadi" });
    } else {
      javob.status(200).json({ message: "User topildi", data: result.rows });
    }
  } catch (error) {
    console.log(error);
    javob.status(500).json({ message: "Serverda hatolik" });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { email, password, name, role, avatar } = req.body;
    const shifrlanganPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "Insert into users(email,password,name,role,avatar)values($1,$2,$3,$4,$5) returning *",
      [email, shifrlanganPassword, name, role, avatar]
    );
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
      email,
    ]);
    if (result.rowCount === 0) {
      res.status(404).json({ message: `Email yoki password hato` });
      return;
    }
    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      res.status(404).json({ message: `Email yoki password hato` });
      return;
    }

    const token = jwt.sign({id: user.id, role: user.role}, 'ketmon word');
    res
      .status(200)
      .json({ message: `Muvaffaqiyatli login qilindi`, user: user, token: token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Serverda hatolik" });
  }
};