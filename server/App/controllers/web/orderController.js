const crypto = require("crypto");
const Razorpay = require("razorpay");
const jwt = require("jsonwebtoken");
const orderModel = require("../../models/orderModel");

const getUserId = (req) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return null;
    }

    try {
        return jwt.verify(token, process.env.TOKENKEY).id;
    } catch (error) {
        return null;
    }
};

const requireUserId = (req, res) => {
    const userId = getUserId(req);

    if (!userId) {
        res.status(401).send({
            status: false,
            message: "Authorization token is required or invalid"
        });
        return null;
    }

    return userId;
};

const orderController = {
    
createRazorpayOrder: async (req, res) => {
    const userId = requireUserId(req, res);
    if (!userId) return;

    try {
        const totalAmount = Number(req.body.totalAmount);

        if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
            return res.status(400).send({
                status: false,
                message: "A valid order amount is required"
            });
        }

        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });

        const razorpayOrder = await razorpay.orders.create({
            amount: Math.round(totalAmount * 100),
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        });

        return res.status(201).send({
            status: true,
            message: "Razorpay order created successfully",
            data: {
                id: razorpayOrder.id,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                key: process.env.RAZORPAY_KEY_ID
            }
        });
    } catch (error) {
        console.error("Create Razorpay order error:", error);

        return res.status(500).send({
            status: false,
            message: "Unable to create Razorpay order"
        });
    }
},

verifyRazorpayPayment: async (req, res) => {
    const userId = requireUserId(req, res);
    if (!userId) return;

    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            orderItems,
            shippingAddress,
            totalAmount
        } = req.body;

        if (
            !razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature ||
            !Array.isArray(orderItems) ||
            orderItems.length === 0 ||
            !shippingAddress ||
            !Number.isFinite(Number(totalAmount)) ||
            Number(totalAmount) <= 0
        ) {
            return res.status(400).send({
                status: false,
                message: "Incomplete payment or order details"
            });
        }

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest("hex");

        const received = Buffer.from(razorpay_signature, "hex");
        const expected = Buffer.from(expectedSignature, "hex");

        if (
            received.length !== expected.length ||
            !crypto.timingSafeEqual(received, expected)
        ) {
            return res.status(400).send({
                status: false,
                message: "Payment signature verification failed"
            });
        }

        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });

        const payment = await razorpay.payments.fetch(
            razorpay_payment_id
        );

        const razorpayOrder = await razorpay.orders.fetch(
            razorpay_order_id
        );

        if (
            payment.order_id !== razorpay_order_id ||
            payment.status !== "captured" ||
            razorpayOrder.status !== "paid" ||
            payment.amount !== Math.round(Number(totalAmount) * 100) ||
            razorpayOrder.amount !== Math.round(Number(totalAmount) * 100)
        ) {
            return res.status(400).send({
                status: false,
                message: "Payment is not captured or the amount does not match"
            });
        }

        const existingOrder = await orderModel.findOne({
            razorpayPaymentId: razorpay_payment_id
        });

        if (existingOrder) {
            return res.send({
                status: true,
                message: "Order already saved",
                data: existingOrder
            });
        }

        const order = await orderModel.create({
            userId,
            orderItems,
            shippingAddress,
            paymentMethod: "online",
            paymentStatus: "success",
            orderStatus: "processing",
            razorpayPaymentId: razorpay_payment_id,
            razorpayOrderId: razorpay_order_id,
            totalAmount: Number(totalAmount)
        });

        return res.status(201).send({
            status: true,
            message: "Payment verified and order saved successfully",
            data: order
        });
    } catch (error) {
        console.error("Verify Razorpay payment error:", error);

        return res.status(500).send({
            status: false,
            message: "Unable to verify payment"
        });
    }
},

    saveOrder: async (req, res) => {
        const userId = requireUserId(req, res);
        if (!userId) return;

        try {
            const order = await orderModel.create({
                userId,
                orderItems: req.body.orderItems,
                shippingAddress: req.body.shippingAddress,
                paymentMethod: req.body.paymentMethod,
                razorpayPaymentId: req.body.razorpayPaymentId,
                razorpayOrderId: req.body.razorpayOrderId,
                totalAmount: req.body.totalAmount
            });

            return res.status(201).send({
                status: true,
                message: "Order created successfully",
                data: order
            });
        } catch (error) {
            return res.status(400).send({
                status: false,
                message: error.message
            });
        }
    },

    getOrders: async (req, res) => {
        const userId = requireUserId(req, res);
        if (!userId) return;

        try {
            const orders = await orderModel.find({ userId }).sort({ createdAt: -1 });

            return res.send({
                status: true,
                message: "Orders fetched successfully",
                data: orders
            });
        } catch (error) {
            return res.status(500).send({
                status: false,
                message: "Unable to fetch orders"
            });
        }
    },

    getorderById: async (req, res) => {
        const userId = requireUserId(req, res);
        if (!userId) return;

        try {
            const order = await orderModel.findOne({
                _id: req.params.id,
                userId
            });

            if (!order) {
                return res.status(404).send({
                    status: false,
                    message: "Order not found"
                });
            }

            return res.send({
                status: true,
                message: "Order fetched successfully",
                data: order
            });
        } catch (error) {
            return res.status(400).send({
                status: false,
                message: error.message
            });
        }
    },

    updateOrderStatus: async (req, res) => {
        const userId = requireUserId(req, res);
        if (!userId) return;

        if (!req.body.orderStatus) {
            return res.status(400).send({
                status: false,
                message: "orderStatus is required"
            });
        }

        try {
            const order = await orderModel.findOneAndUpdate(
                { _id: req.params.id, userId },
                { $set: { orderStatus: req.body.orderStatus } },
                { new: true, runValidators: true }
            );

            if (!order) {
                return res.status(404).send({
                    status: false,
                    message: "Order not found"
                });
            }

            return res.send({
                status: true,
                message: "Order status updated successfully",
                data: order
            });
        } catch (error) {
            return res.status(400).send({
                status: false,
                message: error.message
            });
        }
    },

    updatePaymentStatus: async (req, res) => {
        const userId = requireUserId(req, res);
        if (!userId) return;

        if (!req.body.paymentStatus) {
            return res.status(400).send({
                status: false,
                message: "paymentStatus is required"
            });
        }

        const updates = { paymentStatus: req.body.paymentStatus };
        if (req.body.razorpayPaymentId !== undefined) {
            updates.razorpayPaymentId = req.body.razorpayPaymentId;
        }
        if (req.body.razorpayOrderId !== undefined) {
            updates.razorpayOrderId = req.body.razorpayOrderId;
        }

        try {
            const order = await orderModel.findOneAndUpdate(
                { _id: req.params.id, userId },
                { $set: updates },
                { new: true, runValidators: true }
            );

            if (!order) {
                return res.status(404).send({
                    status: false,
                    message: "Order not found"
                });
            }

            return res.send({
                status: true,
                message: "Payment status updated successfully",
                data: order
            });
        } catch (error) {
            return res.status(400).send({
                status: false,
                message: error.message
            });
        }
    },

    deleteOrder: async (req, res) => {
        const userId = requireUserId(req, res);
        if (!userId) return;

        try {
            const order = await orderModel.findOneAndDelete({
                _id: req.params.id,
                userId
            });

            if (!order) {
                return res.status(404).send({
                    status: false,
                    message: "Order not found"
                });
            }

            return res.send({
                status: true,
                message: "Order deleted successfully",
                data: order
            });
        } catch (error) {
            return res.status(400).send({
                status: false,
                message: error.message
            });
        }
    }
};

module.exports = orderController;