const { CreateAdmin,
    login,
    getAllStudents,
    getStudentByEmailOrUSN,
    updateStudentById,
    defeteStudentById } = require("../controllers/AdminController.js");


const AdminRouter = require("express").Router();

AdminRouter.post("/register", CreateAdmin);
AdminRouter.post("/login", login);
AdminRouter.get("/getAllStudents", getAllStudents);
AdminRouter.get("/getStudentByEmailOrUSN/:email/:USN", getStudentByEmailOrUSN);
AdminRouter.put("/updateStudentById/:id", updateStudentById);
AdminRouter.delete("/defeteStudentById/:id", defeteStudentById);

module.exports = AdminRouter



