const express = require("express");
const pool = require("../db.js");
const { getAllUsers, getOneUser, createUser, login } = require("../controllers/userController.js");
const userRouter = express.Router();

userRouter.get("/", getAllUsers);

userRouter.get("/:id", getOneUser);

userRouter.post("/", createUser);

userRouter.post("/login", login);

module.exports = userRouter;