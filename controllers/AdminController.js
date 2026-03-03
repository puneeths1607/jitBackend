const Admin = require("../models/Admin.js");
const Student = require("../models/Student.js");
const bcrypt = require("bcrypt");



// CreateAdmin Register
const CreateAdmin = async (req, res) => {
    try {
        const { name, email, password, confirmPassword, phone } = req.body;

        // check if admin already exists
        const adminExists = await Admin.findOne({ email });
        if (adminExists) {
            return res.status(400).json({ error: "Admin already exists" });
        }

        // check all the feelds are filled
        if (!name || !email || !password || !confirmPassword || !phone) {
            return res.status(400).json({ error: "All fields are required" });
        }

        // check password and conform password are same
        if (password !== confirmPassword) {
            return res.status(400).json({ error: "Password and confirm password are not same" });
        }

        //hsah the password
        const hashedPassword = await bcrypt.hash(password, 10);


        // save admin to database
        const admin = new Admin({ name, email, password :hashedPassword, phone });
        await admin.save();

        return res.status(201).json({
            message: "Admin created successfully",
            data: admin
        });

    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
}

// login admin

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(404).json({ error: "Admin not found" });
        }
       

        // encrypt password  and chenk the password
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid password" });
        }

        // create token
        const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET);
        res.cookie("token", token, { httpOnly: true });





        return res.status(200).json({ message: "Admin logged in successfully", data: admin });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}



//  get all the students

const getAllStudents = async(req,res)=>{
    try{
        const students = await Student.find();
        return res.status(200).json({ message: "Students fetched successfully", data: students });
    }
    catch{
        return res.status(400).json({ error: error.message });
    }


}


//  get students by email or USN
const getStudentByEmailOrUSN = async(req,res)=>{
    try{
        const { email, USN } = req.params;
        const student = await Student.findOne({ $or: [{ email }, { USN }] });
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        return res.status(200).json({ message: "Student fetched successfully", data: student });
    }
    catch{
        return res.status(400).json({ error: error.message });
    }
    
}

// update student by id
const updateStudentById = async(req,res)=>{
    try{
        const { id } = req.params;
        const { name, email, age, gender, PNO, USN, cource, batch } = req.body;
        const student = await Student.findById(id);
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        student.name = name;
        student.email = email;
        student.age = age;
        student.gender = gender;
        student.PNO = PNO;
        student.USN = USN;
        student.cource = cource;
        student.batch = batch;
        await student.save();
        return res.status(200).json({ message: "Student updated successfully", data: student });
    }
    catch{
        return res.status(400).json({ error: error.message });
    }
    
}


// delete student by id
const defeteStudentById = async(req,res)=>{
    try{
        const { id } = req.params;
        const student = await Student.findByIdAndDelete(id);
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        return res.status(200).json({ message: "Student deleted successfully", data: student });
    }
    catch{
        return res.status(400).json({ error: error.message });
    }
    
}


module.exports = {
    CreateAdmin,
    login,
    getAllStudents,
    getStudentByEmailOrUSN,
    updateStudentById,
    defeteStudentById
}