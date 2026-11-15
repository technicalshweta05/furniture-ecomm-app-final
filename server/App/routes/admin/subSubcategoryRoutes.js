let express = require("express");

const multer = require("multer");
const fs = require("fs");
const path = require("path");

const subSubcategoryController =
  require("../../controllers/admin/subSubcategoryController");

let subSubcategoryRoutes = express.Router();


// CREATE UPLOAD FOLDER IF NOT EXISTS

const uploadPath = path.join(
  __dirname,
  "../../../uploads/sub-sub-category"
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
      Date.now() + file.originalname
    );

  }

});


let uploads = multer({
  storage: storage
});


// CREATE

subSubcategoryRoutes.post(
  "/create",
  uploads.single("image"),
  subSubcategoryController.create
);


// VIEW

subSubcategoryRoutes.get(
  "/view",
  subSubcategoryController.view
);


// DELETE

subSubcategoryRoutes.delete(
  "/delete",
  subSubcategoryController.delete
);


// UPDATE

subSubcategoryRoutes.put(
  "/update/:id",
  uploads.single("image"),
  subSubcategoryController.update
);


// CHANGE STATUS

subSubcategoryRoutes.put(
  "/changeStatus",
  subSubcategoryController.changeStatus
);


module.exports = subSubcategoryRoutes;