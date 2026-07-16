const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
    {
        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Quiz",
            required: true,
        },

        question: {
            type: String,
            required: true,
        },

        options: {
            type: [String],
            required: true,
            validate: {
                validator: function (value) {
                    return value.length === 4;
                },
                message: "Exactly 4 options are required.",
            },
        },

        correctOption: {
            type: Number,
            required: true,
            min: 0,
            max: 3,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Question", questionSchema);