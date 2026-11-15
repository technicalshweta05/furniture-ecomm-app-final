let express = require("express");

const colorController = require("../../controllers/admin/colorController");

let colorRoutes = express.Router();


// Create Color
colorRoutes.post(
    '/create',
    colorController.create
);


// View Color
colorRoutes.get(
    '/view',
    colorController.view
);


// Delete Color
colorRoutes.delete(
    '/delete',
    colorController.delete
);


// Update Color
colorRoutes.put(
    '/update/:id',
    colorController.update
);


// Change Status
colorRoutes.put(
    '/changeStatus',
    colorController.changeStatus
);


module.exports = colorRoutes;