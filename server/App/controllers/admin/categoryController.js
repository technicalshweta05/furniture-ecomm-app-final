const categoryModel = require("../../models/categoryModel");

let categoryController = {

    // CREATE CATEGORY
    create: async (req, res) => {

        console.log(req.body);
        console.log(req.file);

        let { name, order } = req.body;

        try {

            // Check category name already exists or not
            let checkCategory = await categoryModel.findOne({
                name: name
            });

            if (checkCategory) {

                return res.send({
                    status: false,
                    error: {
                        name: "Category name already exists"
                    },
                    message: "category not added"
                });

            }


            // Object to save in database
            let insertObj = {
                name: name,
                order: Number(order)
            };


            // If image is uploaded
            if (req.file) {

                if (req.file.filename) {

                    insertObj.image = req.file.filename;

                }

            }


            console.log("insertObj:", insertObj);


            // Create category
            let category = await categoryModel(insertObj);


            // Save category
            let insertRes = await category.save();


            return res.send({
                status: true,
                message: "category added successfully",
                insertRes
            });

        }
        catch (err) {

            console.log("Category Create Error:", err);

            let error = {};

            if (err.errors) {

                for (let key in err.errors) {

                    error[key] = err.errors[key].message;

                }

            }


            return res.send({
                status: false,
                message: "category not added",
                error
            });

        }

    },


    // VIEW CATEGORIES
    view: async (req, res) => {

        try {

            let viewRes = await categoryModel.find();

            return res.send({
                status: true,
                message: "category viewed successfully",
                viewRes
            });

        }
        catch (err) {

            console.log("Category View Error:", err);

            return res.send({
                status: false,
                message: "category not viewed",
                error: err.message
            });

        }

    },


    // DELETE CATEGORIES
    delete: async (req, res) => {

        try {

            let { ids } = req.body;

            let deleteRes = await categoryModel.deleteMany({
                _id: { $in: ids }
            });

            return res.send({
                status: true,
                message: "category deleted successfully",
                deleteRes
            });

        }
        catch (err) {

            console.log("Category Delete Error:", err);

            return res.send({
                status: false,
                message: "category not deleted",
                error: err.message
            });

        }

    },


    // UPDATE CATEGORY
    update: async (req, res) => {

        try {

            let { id } = req.params;

            let updateObj = {
                name: req.body.name,
                order: Number(req.body.order)
            };


            // If new image is uploaded
            if (req.file) {

                if (req.file.filename) {

                    updateObj.image = req.file.filename;

                }

            }


            let updateRes = await categoryModel.updateOne(
                { _id: id },
                { $set: updateObj }
            );


            return res.send({
                status: true,
                message: "category updated successfully",
                updateRes
            });

        }
        catch (err) {

            console.log("Category Update Error:", err);

            let error = {};

            if (err.errors) {

                for (let key in err.errors) {

                    error[key] = err.errors[key].message;

                }

            }


            return res.send({
                status: false,
                message: "category not updated",
                error
            });

        }

    },


    // CHANGE STATUS
    changeStatus: async (req, res) => {

        try {

            let { ids } = req.body;

            let oldStatus = await categoryModel.find({
                _id: { $in: ids }
            });


            for (let obj of oldStatus) {

                await categoryModel.updateOne(
                    { _id: obj._id },
                    {
                        $set: {
                            status: !obj.status
                        }
                    }
                );

            }


            return res.send({
                status: true,
                message: "category status updated successfully"
            });

        }
        catch (err) {

            console.log("Change Status Error:", err);

            return res.send({
                status: false,
                message: "category status not updated",
                error: err.message
            });

        }

    }

};


module.exports = categoryController;