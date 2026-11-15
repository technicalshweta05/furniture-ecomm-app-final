const countryModel = require("../../models/countryModel");

let countryController = {

    // CREATE COUNTRY
    create: async (req, res) => {
        try {

            console.log("Country Request Body:", req.body);

            let { name, order } = req.body;

            if (!name || order === undefined || order === "") {
                return res.send({
                    status: false,
                    message: "Country name and order are required"
                });
            }

            let country = new countryModel({
                name: name,
                order: Number(order)
            });

            let insertRes = await country.save();

            console.log("Country Inserted:", insertRes);

            res.send({
                status: true,
                message: "Country added successfully",
                insertRes: insertRes
            });

        } catch (error) {

            console.log("COUNTRY CREATE ERROR:", error);

            res.send({
                status: false,
                message: error.message || "Country not added",
                error: error.errors || error
            });

        }
    },


    // VIEW COUNTRY
    view: async (req, res) => {
        try {

            let viewRes = await countryModel.find();

            res.send({
                status: true,
                message: "Country viewed successfully",
                viewRes: viewRes
            });

        } catch (error) {

            console.log("COUNTRY VIEW ERROR:", error);

            res.send({
                status: false,
                message: error.message || "Country not viewed",
                error: error
            });

        }
    },


    // DELETE COUNTRY
    delete: async (req, res) => {
        try {

            let { ids } = req.body;

            let deleteRes = await countryModel.deleteMany({
                _id: { $in: ids }
            });

            res.send({
                status: true,
                message: "Country deleted successfully",
                deleteRes: deleteRes
            });

        } catch (error) {

            console.log("COUNTRY DELETE ERROR:", error);

            res.send({
                status: false,
                message: error.message || "Country not deleted",
                error: error
            });

        }
    },


    // UPDATE COUNTRY
    update: async (req, res) => {
        try {

            let { id } = req.params;
            let { name, order } = req.body;

            let updateRes = await countryModel.updateOne(
                { _id: id },
                {
                    $set: {
                        name: name,
                        order: Number(order)
                    }
                }
            );

            res.send({
                status: true,
                message: "Country updated successfully",
                updateRes: updateRes
            });

        } catch (error) {

            console.log("COUNTRY UPDATE ERROR:", error);

            res.send({
                status: false,
                message: error.message || "Country not updated",
                error: error
            });

        }
    },


    // CHANGE STATUS
    changeStatus: async (req, res) => {
        try {

            let { ids } = req.body;

            let countries = await countryModel.find({
                _id: { $in: ids }
            });

            for (let country of countries) {

                await countryModel.updateOne(
                    { _id: country._id },
                    {
                        $set: {
                            status: !country.status
                        }
                    }
                );

            }

            res.send({
                status: true,
                message: "Country status changed successfully"
            });

        } catch (error) {

            console.log("COUNTRY STATUS ERROR:", error);

            res.send({
                status: false,
                message: error.message || "Country status not changed",
                error: error
            });

        }
    }

};

module.exports = countryController;