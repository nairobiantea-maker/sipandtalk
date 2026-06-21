const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema({
    tea: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: ""
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model(
    "Submission",
    SubmissionSchema
);