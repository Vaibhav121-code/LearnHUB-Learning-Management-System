const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({

    question: {
        type: String,
        required: true,
        trim: true
    },

    options: [
        {
            type: String,
            required: true
        }
    ],

    correctAnswer: {
        type: Number,
        required: true
    },

    marks: {
        type: Number,
        default: 1
    }

});

const quizSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    lesson: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lesson",
        required: true
    },

    questions: [questionSchema],

    passingMarks: {
        type: Number,
        default: 50
    },

    timeLimit: {
        type: Number,
        default: 30
    }

},
{
    timestamps: true
});

module.exports = mongoose.model(
    "Quiz",
    quizSchema
);