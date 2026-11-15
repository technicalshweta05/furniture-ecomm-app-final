const sliderModel = require("../../models/sliderModel");

let sliderController = {

    // CREATE SLIDER

    create: async (req, res) => {

        console.log(req.body);
        console.log(req.file);

        let {
            title,
            order
        } = req.body;

        try {

            // CHECK DUPLICATE TITLE

            let checkSlider =
                await sliderModel.findOne({
                    title: title
                });

            if (checkSlider) {

                return res.send({

                    status: false,

                    error: {
                        title:
                            "Slider title already exists"
                    },

                    message:
                        "Slider not added"

                });

            }


            // CREATE OBJECT

            let insertObj = {

                title: title,

                order: Number(order)

            };


            // IMAGE

            if (req.file) {

                insertObj.image =
                    req.file.filename;

            }


            let slider =
                await sliderModel(insertObj);


            let insertRes =
                await slider.save();


            return res.send({

                status: true,

                message:
                    "Slider added successfully",

                insertRes

            });

        }
        catch (err) {

            console.log(
                "Slider Create Error:",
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
                    "Slider not added",

                error

            });

        }

    },


    // VIEW SLIDER

    view: async (req, res) => {

        try {

            let viewRes =
                await sliderModel.find();


            return res.send({

                status: true,

                message:
                    "Slider viewed successfully",

                viewRes

            });

        }
        catch (err) {

            console.log(
                "Slider View Error:",
                err
            );


            return res.send({

                status: false,

                message:
                    "Slider not viewed",

                error: err.message

            });

        }

    },


    // DELETE SLIDER

    delete: async (req, res) => {

        try {

            let { ids } =
                req.body;


            let deleteRes =
                await sliderModel.deleteMany({

                    _id: {
                        $in: ids
                    }

                });


            return res.send({

                status: true,

                message:
                    "Slider deleted successfully",

                deleteRes

            });

        }
        catch (err) {

            console.log(
                "Slider Delete Error:",
                err
            );


            return res.send({

                status: false,

                message:
                    "Slider not deleted",

                error: err.message

            });

        }

    },


    // UPDATE SLIDER

    update: async (req, res) => {

        try {

            let { id } =
                req.params;


            let {
                title,
                order
            } = req.body;


            let updateObj = {

                title: title,

                order: Number(order)

            };


            // IF NEW IMAGE IS UPLOADED

            if (req.file) {

                updateObj.image =
                    req.file.filename;

            }


            let updateRes =
                await sliderModel.updateOne(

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
                    "Slider updated successfully",

                updateRes

            });

        }
        catch (err) {

            console.log(
                "Slider Update Error:",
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
                    "Slider not updated",

                error

            });

        }

    },


    // CHANGE STATUS

    changeStatus: async (req, res) => {

        try {

            let { ids } =
                req.body;


            let oldStatus =
                await sliderModel.find({

                    _id: {
                        $in: ids
                    }

                });


            for (let obj of oldStatus) {

                await sliderModel.updateOne(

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
                    "Slider status updated successfully"

            });

        }
        catch (err) {

            console.log(
                "Slider Change Status Error:",
                err
            );


            return res.send({

                status: false,

                message:
                    "Slider status not updated",

                error: err.message

            });

        }

    }

};


module.exports = sliderController;