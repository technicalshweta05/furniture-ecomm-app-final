
let express = require("express");
const orderController = require("../../controllers/web/orderController");

let orderRoutes = express.Router();

orderRoutes.post("/place-order", orderController.saveOrder);

orderRoutes.post(
    "/create-razorpay-order",
    orderController.createRazorpayOrder
);

orderRoutes.post(
    "/verify-razorpay-payment",
    orderController.verifyRazorpayPayment
);

orderRoutes.get("/get-orders", orderController.getOrders);
orderRoutes.get("/get-order/:id", orderController.getorderById);

orderRoutes.put(
    "/update-order-status/:id",
    orderController.updateOrderStatus
);

orderRoutes.put(
    "/update-payment-status/:id",
    orderController.updatePaymentStatus
);

orderRoutes.delete(
    "/delete-order/:id",
    orderController.deleteOrder
);

module.exports = orderRoutes;
