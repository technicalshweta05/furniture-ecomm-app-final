const subcategoryModel = require("../../models/subcategoryModel");
const categoryModel = require("../../models/categoryModel");

let subcategoryController = {


    // CREATE SUB CATEGORY
    create: async (req, res) => {

        console.log(req.body);
        console.log(req.file);

        let {
            parentId,
            name,
            order
        } = req.body;


        try {

            // Check parent category
            let parentCategory = await categoryModel.findOne({
                _id: parentId
            });


            if (!parentCategory) {

                return res.send({
                    status: false,
                    error: {
                        parentId: "Parent category not found"
                    },
                    message: "sub category not added"
                });

            }


            // Check duplicate sub category
            let checkSubCategory =
                await subcategoryModel.findOne({
                    parentId: parentId,
                    name: name
                });


            if (checkSubCategory) {

                return res.send({
                    status: false,
                    error: {
                        name: "Sub category name already exists"
                    },
                    message: "sub category not added"
                });

            }


            // Object to save
            let insertObj = {

                parentId: parentId,

                parentName: parentCategory.name,

                name: name,

                order: Number(order)

            };


            // Image
            if (req.file) {

                if (req.file.filename) {

                    insertObj.image = req.file.filename;

                }

            }


            console.log(
                "Sub Category insertObj:",
                insertObj
            );


            let subcategory =
                await subcategoryModel(insertObj);


            let insertRes =
                await subcategory.save();


            return res.send({

                status: true,

                message:
                    "sub category added successfully",

                insertRes

            });

        }
        catch (err) {

            console.log(
                "Sub Category Create Error:",
                err
            );


            let error = {};


            if (err.errors) {

                for (let key in err.errors) {

                    error[key] =
                        err.errors[key].message;

                }

            }


            return res.send({

                status: false,

                message:
                    "sub category not added",

                error

            });

        }

    },


    // VIEW SUB CATEGORIES
    view: async (req, res) => {

        try {

            let viewRes =
                await subcategoryModel.find();


            return res.send({

                status: true,

                message:
                    "sub category viewed successfully",

                viewRes

            });

        }
        catch (err) {

            console.log(
                "Sub Category View Error:",
                err
            );


            return res.send({

                status: false,

                message:
                    "sub category not viewed",

                error: err.message

            });

        }

    },


    // DELETE SUB CATEGORIES
    delete: async (req, res) => {

        try {

            let { ids } = req.body;


            let deleteRes =
                await subcategoryModel.deleteMany({

                    _id: {
                        $in: ids
                    }

                });


            return res.send({

                status: true,

                message:
                    "sub category deleted successfully",

                deleteRes

            });

        }
        catch (err) {

            console.log(
                "Sub Category Delete Error:",
                err
            );


            return res.send({

                status: false,

                message:
                    "sub category not deleted",

                error: err.message

            });

        }

    },


    // UPDATE SUB CATEGORY
    update: async (req, res) => {

        try {

            let { id } = req.params;

            let {
                parentId,
                name,
                order
            } = req.body;


            let updateObj = {

                name: name,

                order: Number(order)

            };


            // If parent category is changed
            if (parentId) {

                let parentCategory =
                    await categoryModel.findOne({
                        _id: parentId
                    });


                if (!parentCategory) {

                    return res.send({

                        status: false,

                        error: {
                            parentId:
                                "Parent category not found"
                        },

                        message:
                            "sub category not updated"

                    });

                }


                updateObj.parentId =
                    parentId;

                updateObj.parentName =
                    parentCategory.name;

            }


            // If new image uploaded
            if (req.file) {

                if (req.file.filename) {

                    updateObj.image =
                        req.file.filename;

                }

            }


            let updateRes =
                await subcategoryModel.updateOne(

                    { _id: id },

                    { $set: updateObj }

                );


            return res.send({

                status: true,

                message:
                    "sub category updated successfully",

                updateRes

            });

        }
        catch (err) {

            console.log(
                "Sub Category Update Error:",
                err
            );


            let error = {};


            if (err.errors) {

                for (let key in err.errors) {

                    error[key] =
                        err.errors[key].message;

                }

            }


            return res.send({

                status: false,

                message:
                    "sub category not updated",

                error

            });

        }

    },


    // CHANGE STATUS
    changeStatus: async (req, res) => {

        try {

            let { ids } = req.body;


            let oldStatus =
                await subcategoryModel.find({

                    _id: {
                        $in: ids
                    }

                });


            for (let obj of oldStatus) {

                await subcategoryModel.updateOne(

                    {
                        _id: obj._id
                    },

                    {
                        $set: {
                            status: !obj.status
                        }
                    }

                );

            }


            return res.send({

                status: true,

                message:
                    "sub category status updated successfully"

            });

        }
        catch (err) {

            console.log(
                "Change Status Error:",
                err
            );


            return res.send({

                status: false,

                message:
                    "sub category status not updated",

                error: err.message

            });

        }

    }

};


module.exports = subcategoryController;