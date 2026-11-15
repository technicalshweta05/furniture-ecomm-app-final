let express = require("express");

const multer = require("multer");

const fs = require("fs");

const sliderController =
    require("../../controllers/admin/sliderController");


let sliderRoutes =
    express.Router();


// CREATE UPLOAD FOLDER

fs.mkdirSync(
    "uploads/slider",
    {
        recursive: true
    }
);


// MULTER STORAGE

const storage =
    multer.diskStorage({

        destination: (req, file, cb) => {

            cb(
                null,
                "uploads/slider"
            );

        },

        filename: (req, file, cb) => {

            cb(
                null,
                Date.now() +
                "-" +
                file.originalname
            );

        }

    });


let uploads =
    multer({
        storage: storage
    });


// CREATE

sliderRoutes.post(
    "/create",
    uploads.single("image"),
    sliderController.create
);


// VIEW

sliderRoutes.get(
    "/view",
    sliderController.view
);


// DELETE

sliderRoutes.delete(
    "/delete",
    sliderController.delete
);


// UPDATE

sliderRoutes.put(
    "/update/:id",
    uploads.single("image"),
    sliderController.update
);


// CHANGE STATUS

sliderRoutes.put(
    "/changeStatus",
    sliderController.changeStatus
);


module.exports =
    sliderRoutes;