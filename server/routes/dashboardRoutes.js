const express = require("express");

const {

    studentDashboard,

    instructorDashboard,

    adminDashboard

} = require("../controllers/dashboardController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Student Dashboard

router.get(
    "/student",
    authMiddleware,
    roleMiddleware("student"),
    studentDashboard
);

// Instructor Dashboard

router.get(
    "/instructor",
    authMiddleware,
    roleMiddleware("instructor"),
    instructorDashboard
);

// Admin Dashboard

router.get(
    "/admin",
    authMiddleware,
    roleMiddleware("admin"),
    adminDashboard
);

module.exports = router;