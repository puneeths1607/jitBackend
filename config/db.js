const mongoose = require("mongoose");

// let db_url = "mongodb://localhost:27017/jit";

const DB_connection = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("Database connected");
    } catch (error) {
        console.log(error);
    }
}

 module.exports = DB_connection