const express = require("express");
const DB_connection = require('./config/db');
const app = express();
const Admin = require("./models/Admin.js");
const AdminRouter = require("./routes/adminRoutes.js");
const dotenv = require("dotenv");



dotenv.config();

PORT = 5000;


// reciving json data
app.use(express.json());
// create admin
app.use("/admin",AdminRouter );
app.use("/student", require("./routes/studentRoutes.js"));

DB_connection()





// server is listening on port 5000
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});