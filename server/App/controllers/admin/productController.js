const productModel = require("../../models/productModel");
const categoryModel = require("../../models/categoryModel");
const subcategoryModel = require("../../models/subcategoryModel");
const subSubcategoryModel = require("../../models/subSubcategoryModel");
const materialModel = require("../../models/materialModel");
const colorModel = require("../../models/colorModel");


const productController = {


    // CREATE PRODUCT

    create: async (req, res) => {

        try {

            console.log("PRODUCT BODY:", req.body);
            console.log("PRODUCT FILES:", req.files);


            let {
                productName,
                parentCategory,
                subCategory,
                subSubCategory,
                material,
                color,
                productType,
                bestSelling,
                actualPrice,
                salePrice,
                stock,
                order,
                description
            } = req.body;


            // CONVERT TO ARRAYS

            let materialIds =
                Array.isArray(material)
                    ? material
                    : material
                        ? [material]
                        : [];


            let colorIds =
                Array.isArray(color)
                    ? color
                    : color
                        ? [color]
                        : [];


            // VALIDATION

            if (!productName) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        productName:
                            "Product name is required"
                    }
                });

            }


            if (!parentCategory) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        parentCategory:
                            "Parent category is required"
                    }
                });

            }


            if (!subCategory) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        subCategory:
                            "Sub category is required"
                    }
                });

            }


            if (!subSubCategory) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        subSubCategory:
                            "Sub sub category is required"
                    }
                });

            }


            if (materialIds.length === 0) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        material:
                            "Please select at least one material"
                    }
                });

            }


            if (colorIds.length === 0) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        color:
                            "Please select at least one color"
                    }
                });

            }


            // CHECK PARENT

            let parent =
                await categoryModel.findOne({
                    _id: parentCategory
                });


            if (!parent) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        parentCategory:
                            "Parent category not found"
                    }
                });

            }


            // CHECK SUB CATEGORY

            let sub =
                await subcategoryModel.findOne({
                    _id: subCategory,
                    parentId: parentCategory
                });


            if (!sub) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        subCategory:
                            "Sub category not found"
                    }
                });

            }


            // CHECK SUB SUB CATEGORY

            let subSub =
                await subSubcategoryModel.findOne({
                    _id: subSubCategory,
                    parentId: parentCategory,
                    subCategoryId: subCategory
                });


            if (!subSub) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        subSubCategory:
                            "Sub sub category not found"
                    }
                });

            }


            // CHECK MATERIALS

            let materials =
                await materialModel.find({
                    _id: {
                        $in: materialIds
                    }
                });


            if (materials.length !== materialIds.length) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        material:
                            "One or more materials are invalid"
                    }
                });

            }


            // CHECK COLORS

            let colors =
                await colorModel.find({
                    _id: {
                        $in: colorIds
                    }
                });


            if (colors.length !== colorIds.length) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        color:
                            "One or more colors are invalid"
                    }
                });

            }


            // IMAGE

            let image =
                req.files?.image?.[0]?.filename;


            let backImage =
                req.files?.backImage?.[0]?.filename;


            let galleryImages =
                req.files?.galleryImages
                    ?.map(
                        item => item.filename
                    ) || [];


            if (!image) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        image:
                            "Product image is required"
                    }
                });

            }


            if (!backImage) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        backImage:
                            "Back image is required"
                    }
                });

            }


            if (galleryImages.length === 0) {

                return res.send({
                    status: false,
                    message: "Product not added",
                    error: {
                        galleryImages:
                            "Gallery image is required"
                    }
                });

            }


            // INSERT OBJECT

            let insertObj = {

                name: productName,

                parent: parentCategory,

                subCategory: subCategory,

                subSubCategory: subSubCategory,

                material: materialIds,

                color: colorIds,

                productType: productType,

                bestSelling:
                    bestSelling === "Yes"
                        ? true
                        : false,

                actualPrice:
                    Number(actualPrice),

                salePrice:
                    Number(salePrice),

                stocks:
                    Number(stock),

                order:
                    Number(order),

                description:
                    description,

                image,

                backImage,

                galleryImages

            };


            console.log(
                "PRODUCT INSERT OBJECT:",
                insertObj
            );


            let product =
                new productModel(insertObj);


            let insertRes =
                await product.save();


            return res.send({

                status: true,

                message:
                    "Product added successfully",

                insertRes

            });

        }
        catch (err) {

            console.log(
                "PRODUCT CREATE ERROR:",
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
                    "Product not added",

                error:
                    Object.keys(error).length
                        ? error
                        : err.message

            });

        }

    },


    // VIEW PRODUCTS

    view: async (req, res) => {

        try {

            let viewRes =
                await productModel.find()
                    .sort({
                        order: 1
                    });


            return res.send({

                status: true,

                message:
                    "Products viewed successfully",

                viewRes

            });

        }
        catch (err) {

            console.log(
                "PRODUCT VIEW ERROR:",
                err
            );


            return res.status(500).send({

                status: false,

                message:
                    "Products not viewed",

                error:
                    err.message

            });

        }

    },


    // DELETE PRODUCTS

    delete: async (req, res) => {

        try {

            let { ids } =
                req.body;


            let deleteRes =
                await productModel.deleteMany({

                    _id: {
                        $in: ids
                    }

                });


            return res.send({

                status: true,

                message:
                    "Products deleted successfully",

                deleteRes

            });

        }
        catch (err) {

            console.log(
                "PRODUCT DELETE ERROR:",
                err
            );


            return res.status(500).send({

                status: false,

                message:
                    "Products not deleted",

                error:
                    err.message

            });

        }

    },


    // UPDATE PRODUCT

    update: async (req, res) => {

        try {

            let { id } =
                req.params;


            let {
                productName,
                parentCategory,
                subCategory,
                subSubCategory,
                material,
                color,
                productType,
                bestSelling,
                actualPrice,
                salePrice,
                stock,
                order,
                description
            } = req.body;


            let materialIds =
                Array.isArray(material)
                    ? material
                    : material
                        ? [material]
                        : [];


            let colorIds =
                Array.isArray(color)
                    ? color
                    : color
                        ? [color]
                        : [];


            let updateObj = {

                name: productName,

                parent: parentCategory,

                subCategory: subCategory,

                subSubCategory: subSubCategory,

                material: materialIds,

                color: colorIds,

                productType: productType,

                bestSelling:
                    bestSelling === "Yes",

                actualPrice:
                    Number(actualPrice),

                salePrice:
                    Number(salePrice),

                stocks:
                    Number(stock),

                order:
                    Number(order),

                description:
                    description

            };


            // NEW PRODUCT IMAGE

            if (
                req.files?.image?.[0]
            ) {

                updateObj.image =
                    req.files.image[0].filename;

            }


            // NEW BACK IMAGE

            if (
                req.files?.backImage?.[0]
            ) {

                updateObj.backImage =
                    req.files.backImage[0].filename;

            }


            // NEW GALLERY

            if (
                req.files?.galleryImages?.length
            ) {

                updateObj.galleryImages =
                    req.files.galleryImages.map(
                        item => item.filename
                    );

            }


            let updateRes =
                await productModel.updateOne(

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
                    "Product updated successfully",

                updateRes

            });

        }
        catch (err) {

            console.log(
                "PRODUCT UPDATE ERROR:",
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
                    "Product not updated",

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

            let { ids } =
                req.body;


            let oldStatus =
                await productModel.find({

                    _id: {
                        $in: ids
                    }

                });


            for (
                let obj of oldStatus
            ) {

                await productModel.updateOne(

                    {
                        _id: obj._id
                    },

                    {
                        $set: {
                            status:
                                !obj.status
                        }
                    }

                );

            }


            return res.send({

                status: true,

                message:
                    "Product status updated successfully"

            });

        }
        catch (err) {

            console.log(
                "PRODUCT STATUS ERROR:",
                err
            );


            return res.status(500).send({

                status: false,

                message:
                    "Product status not updated",

                error:
                    err.message

            });

        }

    }

};


module.exports = productController;