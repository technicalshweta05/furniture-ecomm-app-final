let express=require("express");
const materialController=require("../../controllers/admin/materialController");
let materialRoutes=express.Router() //Api create

//http://localhost:8000/admin/material/create
materialRoutes.post('/create',materialController.create);

//http://localhost:8000/admin/material/view
materialRoutes.get('/view',materialController.view);

//http://localhost:8000/admin/material/delete
materialRoutes.delete('/delete',materialController.delete);

//http://localhost:8000/admin/material/update
materialRoutes.put('/update/:id',materialController.update);

materialRoutes.put('/changeStatus',materialController.changeStatus)
module.exports=materialRoutes;