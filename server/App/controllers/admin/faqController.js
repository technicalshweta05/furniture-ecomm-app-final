const faqModel = require("../../models/faqModel");

let faqController = {

    create: async (req, res) => {
        console.log(req.body);

        let { question, answer, order } = req.body;

        try {

            // check FAQ question already exists or not
            let checkFaq = await faqModel.findOne({
                question: question
            });

            if (checkFaq) {
                return res.send(
                    {
                        status: false,
                        error: {
                            question: "FAQ question already exists"
                        },
                        message: "FAQ not added"
                    }
                );
            }

            let faq = await faqModel(req.body);
            let insertRes = await faq.save();

            return res.send(
                {
                    status: true,
                    message: "FAQ added successfully",
                    insertRes
                }
            );

        }
        catch (err) {

            let error = {};

            for (let key in err.errors) {
                error[key] = err.errors[key].message;
            }

            return res.send(
                {
                    status: false,
                    message: "FAQ not added",
                    error
                }
            );
        }
    },


    view: async (req, res) => {

        let viewRes = await faqModel.find();

        res.send(
            {
                status: true,
                message: "FAQ viewed successfully",
                viewRes
            }
        );

    },


    delete: async (req, res) => {

        let { ids } = req.body;

        let deleteRes = await faqModel.deleteMany({
            _id: { $in: ids }
        });

        res.send(
            {
                status: true,
                message: "FAQ deleted successfully",
                deleteRes
            }
        );

    },


    update: async (req, res) => {

        let { id } = req.params;

        let updateRes = await faqModel.updateOne(
            { _id: id },
            { $set: req.body }
        );

        res.send(
            {
                status: true,
                message: "FAQ updated successfully",
                updateRes
            }
        );

    },


    changeStatus: async (req, res) => {

        try {

            let { ids } = req.body;

            let oldStatus = await faqModel.find({
                _id: { $in: ids }
            });

            for (let obj of oldStatus) {

                await faqModel.updateOne(
                    { _id: obj._id },
                    {
                        $set: {
                            status: !obj.status
                        }
                    }
                );

            }

            return res.send(
                {
                    status: true,
                    message: "FAQ status updated successfully"
                }
            );

        }
        catch (err) {

            console.log("Change Status Error:", err);

            return res.send(
                {
                    status: false,
                    message: "FAQ status not updated",
                    error: err.message
                }
            );

        }

    }

};

module.exports = faqController;