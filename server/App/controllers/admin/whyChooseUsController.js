const whyChooseUsModel = require("../../models/whyChooseUsModel");

let whyChooseUsController = {

    // CREATE
    create: async (req, res) => {

        console.log(req.body);
        console.log(req.file);

        let {
            title,
            description,
            order
        } = req.body;

        try {

            // CHECK DUPLICATE TITLE

            let checkWhyChooseUs =
                await whyChooseUsModel.findOne({
                    title: title
                });

            if (checkWhyChooseUs) {

                return res.send({
                    status: false,

                    error: {
                        title: "Why Choose Us title already exists"
                    },

                    message: "Why Choose Us not added"
                });

            }


            // CREATE OBJECT

            let insertObj = {

                title: title,

                description: description,

                order: Number(order)

            };


            // IMAGE

            if (req.file) {

                insertObj.image =
                    req.file.filename;

            }


            let whyChooseUs =
                await whyChooseUsModel(insertObj);


            let insertRes =
                await whyChooseUs.save();


            return res.send({

                status: true,

                message:
                    "Why Choose Us added successfully",

                insertRes

            });

        }
        catch (err) {

            console.log(
                "Why Choose Us Create Error:",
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
                    "Why Choose Us not added",

                error

            });

        }

    },


    // VIEW
    view: async (req, res) => {

        try {

            let viewRes =
                await whyChooseUsModel.find();


            return res.send({

                status: true,

                message:
                    "Why Choose Us viewed successfully",

                viewRes

            });

        }
        catch (err) {

            console.log(
                "Why Choose Us View Error:",
                err
            );


            return res.send({

                status: false,

                message:
                    "Why Choose Us not viewed",

                error: err.message

            });

        }

    },


    // DELETE
    delete: async (req, res) => {

        try {

            let { ids } =
                req.body;


            let deleteRes =
                await whyChooseUsModel.deleteMany({

                    _id: {
                        $in: ids
                    }

                });


            return res.send({

                status: true,

                message:
                    "Why Choose Us deleted successfully",

                deleteRes

            });

        }
        catch (err) {

            console.log(
                "Why Choose Us Delete Error:",
                err
            );


            return res.send({

                status: false,

                message:
                    "Why Choose Us not deleted",

                error: err.message

            });

        }

    },


    // UPDATE
    update: async (req, res) => {

        try {

            let { id } =
                req.params;


            let {
                title,
                description,
                order
            } = req.body;


            let updateObj = {

                title: title,

                description: description,

                order: Number(order)

            };


            // NEW IMAGE

            if (req.file) {

                updateObj.image =
                    req.file.filename;

            }


            let updateRes =
                await whyChooseUsModel.updateOne(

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
                    "Why Choose Us updated successfully",

                updateRes

            });

        }
        catch (err) {

            console.log(
                "Why Choose Us Update Error:",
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
                    "Why Choose Us not updated",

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
                await whyChooseUsModel.find({

                    _id: {
                        $in: ids
                    }

                });


            for (let obj of oldStatus) {

                await whyChooseUsModel.updateOne(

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
                    "Why Choose Us status updated successfully"

            });

        }
        catch (err) {

            console.log(
                "Why Choose Us Change Status Error:",
                err
            );


            return res.send({

                status: false,

                message:
                    "Why Choose Us status not updated",

                error: err.message

            });

        }

    }

};


module.exports = whyChooseUsController;