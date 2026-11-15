let express = require("express");
const faqController = require("../../controllers/admin/faqController");

let faqRoutes = express.Router(); // API create

// http://localhost:8000/admin/faq/create
faqRoutes.post('/create', faqController.create);

// http://localhost:8000/admin/faq/view
faqRoutes.get('/view', faqController.view);

// http://localhost:8000/admin/faq/delete
faqRoutes.delete('/delete', faqController.delete);

// http://localhost:8000/admin/faq/update
faqRoutes.put('/update/:id', faqController.update);

faqRoutes.put('/changeStatus',faqController.changeStatus)

module.exports = faqRoutes;