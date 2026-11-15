let express = require("express");

const multer = require("multer");

const subCategoryController =
    require("../../controllers/admin/subcategoryController");


let subCategoryRoutes = express.Router();


const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/sub-category");

    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() + file.originalname
        );

    }

});


let uploads = multer({
    storage: storage
});


// CREATE SUB CATEGORY

subCategoryRoutes.post(

    "/create",

    uploads.single("image"),

    subCategoryController.create

);


// VIEW SUB CATEGORY

subCategoryRoutes.get(

    "/view",

    subCategoryController.view

);


// DELETE SUB CATEGORY

subCategoryRoutes.delete(

    "/delete",

    subCategoryController.delete

);


// UPDATE SUB CATEGORY

subCategoryRoutes.put(

    "/update/:id",

    uploads.single("image"),

    subCategoryController.update

);


// CHANGE STATUS

subCategoryRoutes.put(

    "/changeStatus",

    subCategoryController.changeStatus

);


module.exports = subCategoryRoutes;