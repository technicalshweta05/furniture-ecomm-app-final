let express = require("express");

const multer = require("multer");

const categoryController = require("../../controllers/admin/categoryController");

let categoryRoutes = express.Router();


const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/category");

    },

    filename: (req, file, cb) => {

        cb(null, Date.now() + file.originalname);

    }

});


let uploads = multer({
    storage: storage
});


// CREATE CATEGORY

categoryRoutes.post(
    '/create',
    uploads.single("image"),
    categoryController.create
);


// VIEW CATEGORY

categoryRoutes.get(
    '/view',
    categoryController.view
);


// DELETE CATEGORY

categoryRoutes.delete(
    '/delete',
    categoryController.delete
);


// UPDATE CATEGORY

categoryRoutes.put(
    '/update/:id',
    uploads.single("image"),
    categoryController.update
);


// CHANGE STATUS

categoryRoutes.put(
    '/changeStatus',
    categoryController.changeStatus
);


module.exports = categoryRoutes;