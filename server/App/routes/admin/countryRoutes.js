let express = require("express");

const countryController = require("../../controllers/admin/countryController");

let countryRoutes = express.Router();

countryRoutes.post(
    "/create",
    countryController.create
);

countryRoutes.get(
    "/view",
    countryController.view
);

countryRoutes.delete(
    "/delete",
    countryController.delete
);

countryRoutes.put(
    "/update/:id",
    countryController.update
);

countryRoutes.put(
    "/changeStatus",
    countryController.changeStatus
);

module.exports = countryRoutes;