const mongoose = require("mongoose");

// schema for admin with name, email and password with validations
const adminSchema =  new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    
    email: {
        type: String,
        required: true,
        unique: true
    },
    // validate password 
    password: {
        type: String,
        required: true,
        min: 6,
        // password must contain at least one lowercase letter, one uppercase letter, one number and one special character
        match: /(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}/
    }
})

module.exports = mongoose.model("Admin", adminSchema);