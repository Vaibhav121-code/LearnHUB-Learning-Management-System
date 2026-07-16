const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({

    questionIndex: {
        type: Number,
        required: true
    },

    selectedOption: {
        type: Number,
        required: true
    }

});

const quizAttemptSchema = new mongoose.Schema({

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    quiz: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Quiz",
        required: true
    },

    answers: [answerSchema],

    score: {
        type: Number,
        default: 0
    },

    percentage: {
        type: Number,
        default: 0
    },

    passed: {
        type: Boolean,
        default: false
    }

},
{
    timestamps: true
});

module.exports = mongoose.model(
    "QuizAttempt",
    quizAttemptSchema
);