
const express = require("express");
const orderModel = require("../../models/orderModel");

const orderRoutes = express.Router();

// Fetch all orders
orderRoutes.get("/get-all-orders", async (req, res) => {
  try {
    const orders = await orderModel
      .find()
      .populate("userId", "name email phone")
      .sort({ createdAt: -1 });

    return res.send({
      status: true,
      message: "All orders fetched successfully",
      data: orders
    });

  } catch (error) {
    console.error("Fetch admin orders error:", error);

    return res.status(500).send({
      status: false,
      message: "Unable to fetch orders"
    });
  }
});

// Update order status
orderRoutes.put("/update-order-status/:id", async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const allowedStatuses = [
      "pending",
      "success",
      "processing",
      "failed",
      "delivered",
      "cancelled"
    ];

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).send({
        status: false,
        message: "Invalid order status"
      });
    }

    const updatedOrder = await orderModel.findByIdAndUpdate(
      req.params.id,
      { $set: { orderStatus } },
      { new: true, runValidators: true }
    ).populate("userId", "name email phone");

    if (!updatedOrder) {
      return res.status(404).send({
        status: false,
        message: "Order not found"
      });
    }

    return res.send({
      status: true,
      message: "Order status updated successfully",
      data: updatedOrder
    });

  } catch (error) {
    console.error("Update order status error:", error);

    return res.status(400).send({
      status: false,
      message: error.message || "Unable to update order status"
    });
  }
});

module.exports = orderRoutes;
