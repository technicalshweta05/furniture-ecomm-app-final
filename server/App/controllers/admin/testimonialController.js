const fs = require("fs");
const path = require("path");

const testimonialModel = require("../../models/testimonialModel");

let testimonialController = {

    // ADD TESTIMONIAL

    create: async (req, res) => {

        try {

            console.log(
                "Testimonial Request Body:",
                req.body
            );

            console.log(
                "Testimonial Uploaded File:",
                req.file
            );

            let {
                name,
                designation,
                rating,
                order,
                message
            } = req.body;


            if (!req.file) {

                return res.send({

                    status: false,

                    message:
                        "Testimonial image is required"

                });

            }


            let image =
                "/uploads/" +
                req.file.filename;


            let testimonial =
                new testimonialModel({

                    name: name,

                    designation: designation,

                    rating: Number(rating),

                    order: Number(order),

                    message: message,

                    image: image

                });


            let insertRes =
                await testimonial.save();


            console.log(
                "Testimonial Inserted:",
                insertRes
            );


            res.send({

                status: true,

                message:
                    "Testimonial added successfully",

                insertRes:
                    insertRes

            });

        }
        catch (error) {

            console.log(
                "TESTIMONIAL CREATE ERROR:",
                error
            );


            res.send({

                status: false,

                message:
                    error.message ||
                    "Testimonial not added",

                error:
                    error.errors ||
                    error

            });

        }

    },


    // VIEW TESTIMONIAL

    view: async (req, res) => {

        try {

            let viewRes =
                await testimonialModel.find();


            res.send({

                status: true,

                message:
                    "Testimonial viewed successfully",

                viewRes:
                    viewRes

            });

        }
        catch (error) {

            console.log(
                "TESTIMONIAL VIEW ERROR:",
                error
            );


            res.send({

                status: false,

                message:
                    error.message ||
                    "Testimonial not viewed",

                error:
                    error

            });

        }

    },


    // DELETE TESTIMONIAL

    delete: async (req, res) => {

        try {

            console.log(
                "Delete Testimonial Request:",
                req.body
            );


            let { ids } = req.body;


            // CHECK IDS

            if (
                !ids ||
                !Array.isArray(ids) ||
                ids.length === 0
            ) {

                return res.send({

                    status: false,

                    message:
                        "Please select testimonial"

                });

            }


            // FIND SELECTED TESTIMONIALS

            let testimonials =
                await testimonialModel.find({

                    _id: {
                        $in: ids
                    }

                });


            console.log(
                "Testimonials Found For Delete:",
                testimonials
            );


            if (testimonials.length === 0) {

                return res.send({

                    status: false,

                    message:
                        "Testimonial not found"

                });

            }


            // DELETE UPLOADED IMAGES

            for (
                let testimonial
                of testimonials
            ) {

                if (testimonial.image) {

                    let imageName =
                        path.basename(
                            testimonial.image
                        );


                    let imagePath =
                        path.join(
                            __dirname,
                            "../../../uploads",
                            imageName
                        );


                    console.log(
                        "Image Path:",
                        imagePath
                    );


                    if (
                        fs.existsSync(
                            imagePath
                        )
                    ) {

                        fs.unlinkSync(
                            imagePath
                        );


                        console.log(
                            "Image Deleted:",
                            imagePath
                        );

                    }

                }

            }


            // DELETE FROM DATABASE

            let deleteRes =
                await testimonialModel.deleteMany({

                    _id: {
                        $in: ids
                    }

                });


            console.log(
                "Delete Testimonial Response:",
                deleteRes
            );


            if (
                deleteRes.deletedCount === 0
            ) {

                return res.send({

                    status: false,

                    message:
                        "Testimonial not deleted"

                });

            }


            res.send({

                status: true,

                message:
                    "Testimonial deleted successfully",

                deleteRes:
                    deleteRes

            });

        }
        catch (error) {

            console.log(
                "TESTIMONIAL DELETE ERROR:",
                error
            );


            res.send({

                status: false,

                message:
                    error.message ||
                    "Testimonial not deleted",

                error:
                    error

            });

        }

    },


    // UPDATE TESTIMONIAL

    update: async (req, res) => {

        try {

            let { id } =
                req.params;


            let {
                name,
                designation,
                rating,
                order,
                message,
                image
            } = req.body;


            let updateRes =
                await testimonialModel.updateOne(

                    {
                        _id: id
                    },

                    {
                        $set: {

                            name:
                                name,

                            designation:
                                designation,

                            rating:
                                Number(
                                    rating
                                ),

                            order:
                                Number(
                                    order
                                ),

                            message:
                                message,

                            image:
                                image

                        }

                    }

                );


            res.send({

                status: true,

                message:
                    "Testimonial updated successfully",

                updateRes:
                    updateRes

            });

        }
        catch (error) {

            console.log(
                "TESTIMONIAL UPDATE ERROR:",
                error
            );


            res.send({

                status: false,

                message:
                    error.message ||
                    "Testimonial not updated",

                error:
                    error

            });

        }

    },


    // CHANGE STATUS

    changeStatus: async (
        req,
        res
    ) => {

        try {

            let { ids } =
                req.body;


            let testimonials =
                await testimonialModel.find({

                    _id: {
                        $in: ids
                    }

                });


            for (
                let testimonial
                of testimonials
            ) {

                await testimonialModel.updateOne(

                    {
                        _id:
                            testimonial._id
                    },

                    {
                        $set: {

                            status:
                                !testimonial.status

                        }

                    }

                );

            }


            res.send({

                status: true,

                message:
                    "Testimonial status changed successfully"

            });

        }
        catch (error) {

            console.log(
                "TESTIMONIAL STATUS ERROR:",
                error
            );


            res.send({

                status: false,

                message:
                    error.message ||
                    "Testimonial status not changed",

                error:
                    error

            });

        }

    }

};


module.exports =
    testimonialController;