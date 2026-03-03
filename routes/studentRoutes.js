const { createStudent, loginStudent } = require("../controllers/StudentController.js");

const StudentRouter = require("express").Router();

StudentRouter.post("/register", createStudent);
StudentRouter.post("/login", loginStudent);

module.exports = StudentRouter;