const express = require("express");

const {

    createLesson,

    getLessonsByCourse,

    getLessonById,

    updateLesson,

    deleteLesson

} = require("../controllers/lessonController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Public Routes

router.get("/course/:courseId", getLessonsByCourse);

router.get("/:id", getLessonById);

// Instructor Routes

router.post(
    "/",
    authMiddleware,
    roleMiddleware("instructor"),
    createLesson
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    updateLesson
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    deleteLesson
);

module.exports = router;