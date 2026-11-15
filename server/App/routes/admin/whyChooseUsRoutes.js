let express = require("express");

const multer = require("multer");

const fs = require("fs");

const whyChooseUsController =
    require("../../controllers/admin/whyChooseUsController");


let whyChooseUsRoutes =
    express.Router();


// CREATE UPLOAD FOLDER

fs.mkdirSync(
    "uploads/why-choose-us",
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
                "uploads/why-choose-us"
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

whyChooseUsRoutes.post(
    "/create",
    uploads.single("image"),
    whyChooseUsController.create
);


// VIEW

whyChooseUsRoutes.get(
    "/view",
    whyChooseUsController.view
);


// DELETE

whyChooseUsRoutes.delete(
    "/delete",
    whyChooseUsController.delete
);


// UPDATE

whyChooseUsRoutes.put(
    "/update/:id",
    uploads.single("image"),
    whyChooseUsController.update
);


// CHANGE STATUS

whyChooseUsRoutes.put(
    "/changeStatus",
    whyChooseUsController.changeStatus
);


module.exports =
    whyChooseUsRoutes;