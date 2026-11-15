const subSubcategoryModel = require("../../models/subSubcategoryModel");
const categoryModel = require("../../models/categoryModel");
const subcategoryModel = require("../../models/subcategoryModel");

let subSubcategoryController = {

    // CREATE SUB SUB CATEGORY
    create: async (req, res) => {

        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

        try {

            let {
                parentId,
                subCategoryId,
                name,
                order
            } = req.body;


            // CHECK PARENT CATEGORY

            let parentCategory =
                await categoryModel.findOne({
                    _id: parentId
                });


            if (!parentCategory) {

                return res.send({
                    status: false,
                    message: "Sub Sub Category not added",
                    error: {
                        parentId: "Parent category not found"
                    }
                });

            }


            // CHECK SUB CATEGORY

            let subCategory =
                await subcategoryModel.findOne({
                    _id: subCategoryId,
                    parentId: parentId
                });


            if (!subCategory) {

                return res.send({
                    status: false,
                    message: "Sub Sub Category not added",
                    error: {
                        subCategoryId:
                            "Sub category not found"
                    }
                });

            }


            // CHECK DUPLICATE

            let checkSubSubCategory =
                await subSubcategoryModel.findOne({
                    parentId: parentId,
                    subCategoryId: subCategoryId,
                    name: name
                });


            if (checkSubSubCategory) {

                return res.send({
                    status: false,
                    message: "Sub Sub Category not added",
                    error: {
                        name:
                            "Sub Sub Category name already exists"
                    }
                });

            }


            // OBJECT

            let insertObj = {

                parentId: parentId,

                parentName: parentCategory.name,

                subCategoryId: subCategoryId,

                subCategoryName: subCategory.name,

                name: name,

                order: Number(order)

            };


            // IMAGE

            if (req.file) {

                insertObj.image =
                    req.file.filename;

            }


            console.log(
                "INSERT OBJECT:",
                insertObj
            );


            let subSubCategory =
                new subSubcategoryModel(insertObj);


            let insertRes =
                await subSubCategory.save();


            return res.send({

                status: true,

                message:
                    "Sub Sub Category added successfully",

                insertRes

            });

        }
        catch (err) {

            console.log(
                "SUB SUB CATEGORY CREATE ERROR:",
                err
            );


            let error = {};


            if (err.errors) {

                for (let key in err.errors) {

                    error[key] =
                        err.errors[key].message;

                }

            }


            return res.status(500).send({

                status: false,

                message:
                    "Sub Sub Category not added",

                error:

                    Object.keys(error).length
                        ? error
                        : err.message

            });

        }

    },


    // VIEW

    view: async (req, res) => {

        try {

            let viewRes =
                await subSubcategoryModel.find();


            return res.send({

                status: true,

                message:
                    "Sub Sub Category viewed successfully",

                viewRes

            });

        }
        catch (err) {

            console.log(
                "SUB SUB CATEGORY VIEW ERROR:",
                err
            );


            return res.status(500).send({

                status: false,

                message:
                    "Sub Sub Category not viewed",

                error: err.message

            });

        }

    },


    // DELETE

    delete: async (req, res) => {

        try {

            let { ids } = req.body;


            let deleteRes =
                await subSubcategoryModel.deleteMany({

                    _id: {
                        $in: ids
                    }

                });


            return res.send({

                status: true,

                message:
                    "Sub Sub Category deleted successfully",

                deleteRes

            });

        }
        catch (err) {

            console.log(
                "SUB SUB CATEGORY DELETE ERROR:",
                err
            );


            return res.status(500).send({

                status: false,

                message:
                    "Sub Sub Category not deleted",

                error: err.message

            });

        }

    },


    // UPDATE

    update: async (req, res) => {

        try {

            let { id } = req.params;


            let {
                parentId,
                subCategoryId,
                name,
                order
            } = req.body;


            let updateObj = {

                name: name,

                order: Number(order)

            };


            // PARENT CATEGORY

            if (parentId) {

                let parentCategory =
                    await categoryModel.findOne({
                        _id: parentId
                    });


                if (!parentCategory) {

                    return res.send({

                        status: false,

                        message:
                            "Sub Sub Category not updated",

                        error: {
                            parentId:
                                "Parent category not found"
                        }

                    });

                }


                updateObj.parentId =
                    parentId;

                updateObj.parentName =
                    parentCategory.name;

            }


            // SUB CATEGORY

            if (subCategoryId) {

                let subCategory =
                    await subcategoryModel.findOne({
                        _id: subCategoryId
                    });


                if (!subCategory) {

                    return res.send({

                        status: false,

                        message:
                            "Sub Sub Category not updated",

                        error: {
                            subCategoryId:
                                "Sub category not found"
                        }

                    });

                }


                updateObj.subCategoryId =
                    subCategoryId;

                updateObj.subCategoryName =
                    subCategory.name;

            }


            // NEW IMAGE

            if (req.file) {

                updateObj.image =
                    req.file.filename;

            }


            let updateRes =
                await subSubcategoryModel.updateOne(

                    {
                        _id: id
                    },

                    {
                        $set: updateObj
                    }

                );


            return res.send({

                status: true,

                message:
                    "Sub Sub Category updated successfully",

                updateRes

            });

        }
        catch (err) {

            console.log(
                "SUB SUB CATEGORY UPDATE ERROR:",
                err
            );


            let error = {};


            if (err.errors) {

                for (let key in err.errors) {

                    error[key] =
                        err.errors[key].message;

                }

            }


            return res.status(500).send({

                status: false,

                message:
                    "Sub Sub Category not updated",

                error:

                    Object.keys(error).length
                        ? error
                        : err.message

            });

        }

    },


    // CHANGE STATUS

    changeStatus: async (req, res) => {

        try {

            let { ids } = req.body;


            let oldStatus =
                await subSubcategoryModel.find({

                    _id: {
                        $in: ids
                    }

                });


            for (let obj of oldStatus) {

                await subSubcategoryModel.updateOne(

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
                    "Sub Sub Category status updated successfully"

            });

        }
        catch (err) {

            console.log(
                "SUB SUB CATEGORY STATUS ERROR:",
                err
            );


            return res.status(500).send({

                status: false,

                message:
                    "Sub Sub Category status not updated",

                error: err.message

            });

        }

    }

};


module.exports = subSubcategoryController;