let express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const productController = require("../../controllers/admin/productController");

let productRoutes = express.Router();


// CREATE UPLOAD FOLDER

let uploadPath = path.join(
    process.cwd(),
    "uploads",
    "product"
);

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, {
        recursive: true
    });
}


// MULTER STORAGE

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, uploadPath);

    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() +
            "-" +
            file.originalname.replace(/\s+/g, "-")
        );

    }

});


let uploads = multer({
    storage: storage
});


// CREATE

productRoutes.post(
    "/create",
    uploads.fields([
        {
            name: "image",
            maxCount: 1
        },
        {
            name: "backImage",
            maxCount: 1
        },
        {
            name: "galleryImages",
            maxCount: 20
        }
    ]),
    productController.create
);


// VIEW

productRoutes.get(
    "/view",
    productController.view
);


// DELETE

productRoutes.delete(
    "/delete",
    productController.delete
);


// UPDATE

productRoutes.put(
    "/update/:id",
    uploads.fields([
        {
            name: "image",
            maxCount: 1
        },
        {
            name: "backImage",
            maxCount: 1
        },
        {
            name: "galleryImages",
            maxCount: 20
        }
    ]),
    productController.update
);


// CHANGE STATUS

productRoutes.put(
    "/changeStatus",
    productController.changeStatus
);


module.exports = productRoutes;