const express = require("express");

const {

    enrollCourse,

    getMyCourses,

    completeLesson,

    getProgress,

    unenrollCourse

} = require("../controllers/enrollmentController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Student Routes

router.post(
    "/",
    authMiddleware,
    roleMiddleware("student"),
    enrollCourse
);

router.get(
    "/my-courses",
    authMiddleware,
    roleMiddleware("student"),
    getMyCourses
);

router.put(
    "/complete/:lessonId",
    authMiddleware,
    roleMiddleware("student"),
    completeLesson
);

router.get(
    "/progress/:courseId",
    authMiddleware,
    roleMiddleware("student"),
    getProgress
);

router.delete(
    "/:courseId",
    authMiddleware,
    roleMiddleware("student"),
    unenrollCourse
);

module.exports = router;