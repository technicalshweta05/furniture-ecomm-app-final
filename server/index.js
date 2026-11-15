
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const adminRoutes = require("./App/routes/admin/adminRoutes");
const webRoutes = require("./App/routes/web/webRoutes");

const App = express();

App.use(express.json());
App.use(cors());

App.use("/uploads", express.static("uploads"));

App.use("/admin", adminRoutes);
App.use("/web", webRoutes);

mongoose.connect(
    `${process.env.CONNECTIONURL}${process.env.DBNAME}`
)
.then(() => {
    App.listen(8000, () => {
        console.log("Server is running on port 8000");
    });
})
.catch((error) => {
    console.log("Database connection error:", error);
});
