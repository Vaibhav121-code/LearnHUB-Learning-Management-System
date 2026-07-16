const express = require("express");

const {

    createQuiz,
    getLessonQuiz,
    getQuizById,
    updateQuiz,
    deleteQuiz,
    submitQuiz,
    getResult,
    getMyResults

} = require("../controllers/quizController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Public

router.get("/lesson/:lessonId", getLessonQuiz);



// Instructor

router.post(
    "/",
    authMiddleware,
    roleMiddleware("instructor"),
    createQuiz
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    updateQuiz
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor"),
    deleteQuiz
);

// Student

router.post(
    "/submit/:quizId",
    authMiddleware,
    roleMiddleware("student"),
    submitQuiz
);

router.get(
    "/result/:attemptId",
    authMiddleware,
    roleMiddleware("student"),
    getResult
);

router.get(
    "/my-results",
    authMiddleware,
    roleMiddleware("student"),
    getMyResults
);
router.get("/:id", getQuizById);

module.exports = router;