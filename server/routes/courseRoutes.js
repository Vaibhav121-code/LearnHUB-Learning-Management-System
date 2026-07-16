const express = require("express");

const {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
} = require("../controllers/courseController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Public Routes
router.get("/", getAllCourses);
router.get("/:id", getCourseById);

// Instructor Routes
router.post(
    "/",
    authMiddleware,
    roleMiddleware("instructor"),
    createCourse
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    updateCourse
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    deleteCourse
);

module.exports = router;