const Student = require("../models/Student.js");

const createStudent = async (req, res) => {
    try {
        const { name, email, age, gender, PNO, USN, cource, batch, password, confirmPassword } = req.body;

        if (!name || !email || !age || !gender || !PNO || !USN || !cource || !batch || !password || !confirmPassword) {
            return res.status(400).json({ error: "All fields are required" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ error: "Password and confirm password are not same" });
        }

        const existingStudent = await Student.findOne({ email });
        if (existingStudent) {
            return res.status(400).json({ error: "Student already exists" });
        }

        const student = new Student({ name, email, age, gender, PNO, USN, cource, batch, password });
        await student.save();

        res.status(201).json({ message: "Student created successfully", data: student });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        const student = await Student.findOne({ email });
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }

        if (student.password !== password) {
            return res.status(401).json({ error: "Invalid password" });
        }

        return res.status(200).json({ message: "Student logged in successfully", data: student });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};




module.exports = { createStudent, loginStudent };