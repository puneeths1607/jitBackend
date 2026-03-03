const mongoose = require("mongoose");
// name , email , age , gender , PNO, USN ,cource , batch ,password
const StudentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        match: /^[A-Za-z\s]+$/
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
    },
    age: {
        type: Number,
        required: true,
        
    },
    gender: {
        type: String,
        required: true,
        enum: ['male', 'female', 'other']
    },
    PNO: {
        type: Number,
        required: true,
        match: /^\d{10}$/
    },
    USN: {
        type: String,
        required: true,
        unique: true,
        match: /^[A-Za-z0-9]+$/
    },
    cource: {
        type: String,
        required: true,
        enum: ['btech', 'mtech', 'phd', 'msc', 'mca', 'bca']
    },
  
    password: {
        type: String,
        required: true,
        match: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}$/
    }
})



module.exports = mongoose.model("Student", StudentSchema);