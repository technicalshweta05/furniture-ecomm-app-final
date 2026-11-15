const colorModel = require("../../models/colorModel");

let colorController = {

    // CREATE COLOR
    create: async (req, res) => {

        console.log(req.body);

        let { name, code, order } = req.body;

        try {

            // Check color name already exists or not
            let checkColor = await colorModel.findOne({ name: name });

            if (checkColor) {

                return res.send({
                    status: false,
                    error: {
                        name: "Color name already exists"
                    },
                    message: "color not added"
                });

            }

            let color = await colorModel(req.body);

            let insertRes = await color.save();

            return res.send({
                status: true,
                message: "color added successfully",
                insertRes
            });

        }
        catch (err) {

            let error = {};

            for (let key in err.errors) {
                error[key] = err.errors[key].message;
            }

            return res.send({
                status: false,
                message: "color not added",
                error
            });

        }

    },


    // VIEW COLORS
    view: async (req, res) => {

        let viewRes = await colorModel.find();

        res.send({
            status: true,
            message: "color viewed successfully",
            viewRes
        });

    },


    // DELETE COLORS
    delete: async (req, res) => {

        let { ids } = req.body;

        let deleteRes = await colorModel.deleteMany({
            _id: { $in: ids }
        });

        res.send({
            status: true,
            message: "color deleted successfully",
            deleteRes
        });

    },


    // UPDATE COLOR
    update: async (req, res) => {

        let { id } = req.params;

        let updateRes = await colorModel.updateOne(
            { _id: id },
            { $set: req.body }
        );

        res.send({
            status: true,
            message: "color updated successfully",
            updateRes
        });

    },


    // CHANGE STATUS
    changeStatus: async (req, res) => {

        try {

            let { ids } = req.body;

            let oldStatus = await colorModel.find({
                _id: { $in: ids }
            });

            for (let obj of oldStatus) {

                await colorModel.updateOne(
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
                message: "color status updated successfully"
            });

        }
        catch (err) {

            console.log("Change Status Error:", err);

            return res.send({
                status: false,
                message: "color status not updated",
                error: err.message
            });

        }

    }

};

module.exports = colorController;