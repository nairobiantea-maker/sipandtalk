const express = require("express");
const router = express.Router();
const multer = require("multer");

const Submission = require("../models/Submission");

// Upload Storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/uploads");
    },

    filename: function (req, file, cb) {
        cb(
            null,
            Date.now() + "-" + file.originalname
        );
    }
});

const upload = multer({ storage });

// Submit Tea
router.post(
    "/",
    upload.single("image"),
    async (req, res) => {

        try {

            const submission =
                await Submission.create({

                    tea: req.body.tea,

                    image: req.file
                        ? "/uploads/" +
                          req.file.filename
                        : ""

                });

            res.json({
                success: true,
                submission
            });

        } catch (error) {

            res.status(500).json({
                success: false,
                message: error.message
            });

        }

    }
);

// Get All Tea
router.get("/", async (req, res) => {

    try {

        const submissions =
            await Submission.find()
            .sort({
                createdAt: -1
            });

        res.json(submissions);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;