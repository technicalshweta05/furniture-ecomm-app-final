const materialModel = require("../../models/materialModel");

let materialController = {

    create: async (req, res) => {
        console.log(req.body);

        let { name, order } = req.body;

        try {

            // check material name already exists or not
            let checkMaterial = await materialModel.findOne({
                name: name
            });

            if (checkMaterial) {
                return res.send(
                    {
                        status: false,
                        error: {
                            name: "Material name already exists"
                        },
                        message: "material not added"
                    }
                );
            }

            let material = await materialModel(req.body);
            let insertRes = await material.save();

            return res.send(
                {
                    status: true,
                    message: "material added successfully",
                    insertRes
                }
            );

        }
        catch (err) {

            let error = {};

            if (err.errors) {
                for (let key in err.errors) {
                    error[key] = err.errors[key].message;
                }
            }
            else {
                error.message = err.message;
            }

            return res.send(
                {
                    status: false,
                    message: "material not added",
                    error
                }
            );
        }
    },


    view: async (req, res) => {

        let viewRes = await materialModel.find();

        res.send(
            {
                status: true,
                message: "material viewed successfully",
                viewRes
            }
        );
    },


    delete: async (req, res) => {

        let { ids } = req.body;

        let deleteRes = await materialModel.deleteMany({
            _id: { $in: ids }
        });

        res.send(
            {
                status: true,
                message: "material deleted successfully",
                deleteRes
            }
        );
    },


    update: async (req, res) => {

        let { id } = req.params;

        let updateRes = await materialModel.updateOne(
            { _id: id },
            { $set: req.body }
        );

        res.send(
            {
                status: true,
                message: "material updated successfully",
                updateRes
            }
        );
    },


    changeStatus: async (req, res) => {

        try {

            let { ids } = req.body;

            let oldStatus = await materialModel.find({
                _id: { $in: ids }
            });

            for (let obj of oldStatus) {

                await materialModel.updateOne(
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
                    message: "material status updated successfully"
                }
            );

        }
        catch (err) {

            console.log("Change Status Error:", err);

            return res.send(
                {
                    status: false,
                    message: "material status not updated",
                    error: err.message
                }
            );
        }
    }

};

module.exports = materialController;