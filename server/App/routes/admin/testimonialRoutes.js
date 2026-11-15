let express = require("express");
const multer = require("multer");
const path = require("path");

const testimonialController =
    require("../../controllers/admin/testimonialController");

let testimonialRoutes = express.Router();


// MULTER STORAGE

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/");

    },

    filename: (req, file, cb) => {

        let uniqueName =
            Date.now() +
            "-" +
            Math.round(
                Math.random() * 1E9
            ) +
            path.extname(
                file.originalname
            );

        cb(
            null,
            uniqueName
        );

    }

});


const upload = multer({

    storage: storage,

    fileFilter: (req, file, cb) => {

        if (
            file.mimetype.startsWith(
                "image/"
            )
        ) {

            cb(null, true);

        }
        else {

            cb(
                new Error(
                    "Only image files are allowed"
                )
            );

        }

    }

});


testimonialRoutes.post(
    "/create",
    upload.single("image"),
    testimonialController.create
);


testimonialRoutes.get(
    "/view",
    testimonialController.view
);


testimonialRoutes.delete(
    "/delete",
    testimonialController.delete
);


testimonialRoutes.put(
    "/update/:id",
    testimonialController.update
);


testimonialRoutes.put(
    "/changeStatus",
    testimonialController.changeStatus
);


module.exports = testimonialRoutes;