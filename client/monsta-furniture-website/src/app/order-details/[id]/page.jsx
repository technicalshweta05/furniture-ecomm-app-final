"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";

const API = process.env.NEXT_PUBLIC_APIBASEURL;

export default function OrderDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const orderId = Array.isArray(params.id) ? params.id[0] : params.id;

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    setError("Please log in to view your order.");
                    setLoading(false);
                    return;
                }

                const response = await axios.get(
                    `${API}order/get-order/${orderId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (!response.data.status) {
                    throw new Error(
                        response.data.message || "Order not found"
                    );
                }

                setOrder(response.data.data);
            } catch (err) {
                console.error(
                    "Fetch order error:",
                    err.response?.data || err
                );

                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to fetch order details."
                );
            } finally {
                setLoading(false);
            }
        };

        if (orderId) {
            fetchOrder();
        } else {
            setError("Invalid order ID.");
            setLoading(false);
        }
    }, [orderId]);

    const money = (value) =>
        Number(value || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    if (loading) {
        return (
            <section className="py-20 text-center">
                Loading order details...
            </section>
        );
    }

    if (error || !order) {
        return (
            <section className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="text-center">
                    <h1 className="text-[30px] font-serif font-bold text-[#222]">
                        Order Not Found
                    </h1>

                    <p className="text-gray-600 mt-4">
                        {error || "We could not find this order."}
                    </p>

                    <button
                        onClick={() => router.push("/dashboard")}
                        className="mt-6 bg-[#222] text-white px-8 h-[50px] font-semibold hover:bg-[#c89b72] transition"
                    >
                        Back To Dashboard
                    </button>
                </div>
            </section>
        );
    }

    const address = order.shippingAddress || {};
    const items = order.orderItems || [];

    return (
        <section className="bg-white min-h-screen">
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="text-center py-[50px] border-b border-gray-200">
                    <h1 className="font-serif font-bold text-[42px] text-[#222]">
                        Order Details
                    </h1>

                    <div className="flex justify-center items-center gap-3 mt-2 text-[15px]">
                        <span>Home</span>
                        <span className="text-[#c89b72]">&gt;</span>
                        <span>My Dashboard</span>
                        <span className="text-[#c89b72]">&gt;</span>
                        <span className="text-[#c89b72]">Order Details</span>
                    </div>
                </div>
            </div>

            <div className="max-w-[1200px] mx-auto px-4 py-[60px]">
                <button
                    onClick={() => router.push("/dashboard")}
                    className="mb-[30px] text-[#c89b72] font-semibold hover:text-[#222] transition"
                >
                    ← Back To Dashboard
                </button>

                <div className="border border-gray-200 p-[30px] mb-[30px]">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                            <p className="text-[15px] text-gray-500 mb-2">
                                Order Number
                            </p>
                            <p className="font-bold text-[#222] break-all">
                                #{order._id}
                            </p>
                        </div>

                        <div>
                            <p className="text-[15px] text-gray-500 mb-2">
                                Order Date
                            </p>
                            <p className="font-semibold text-[#222]">
                                {order.createdAt
                                    ? new Date(order.createdAt).toLocaleDateString("en-IN")
                                    : "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-[15px] text-gray-500 mb-2">
                                Order Status
                            </p>
                            <span className="inline-block px-5 py-2 bg-gray-100 text-gray-800 text-[14px] font-semibold capitalize">
                                {order.orderStatus}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                        <p>
                            <strong>Payment Method:</strong>{" "}
                            {order.paymentMethod === "online"
                                ? "Razorpay"
                                : "Cash on Delivery"}
                        </p>

                        <p>
                            <strong>Payment Status:</strong>{" "}
                            <span className="capitalize">
                                {order.paymentStatus}
                            </span>
                        </p>

                        {order.razorpayPaymentId && (
                            <p className="md:col-span-2 break-all">
                                <strong>Payment ID:</strong>{" "}
                                {order.razorpayPaymentId}
                            </p>
                        )}
                    </div>
                </div>

                <div className="mb-[30px]">
                    <h2 className="font-serif font-bold text-[30px] text-[#222] mb-[20px]">
                        Ordered Items
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="w-full border border-gray-200 border-collapse min-w-[650px]">
                            <thead>
                                <tr className="bg-[#222] text-white">
                                    <th className="px-5 py-4 text-left">Product</th>
                                    <th className="px-5 py-4 text-center">Price</th>
                                    <th className="px-5 py-4 text-center">Quantity</th>
                                    <th className="px-5 py-4 text-center">Subtotal</th>
                                </tr>
                            </thead>

                            <tbody>
                                {items.map((item, index) => (
                                    <tr
                                        key={item.id || item._id || index}
                                        className="border-b border-gray-200"
                                    >
                                        <td className="px-5 py-5 font-semibold text-[#222]">
                                            {item.name || item.title || item.productName || "Product"}
                                        </td>

                                        <td className="px-5 py-5 text-center">
                                            Rs. {money(item.price)}
                                        </td>

                                        <td className="px-5 py-5 text-center">
                                            {item.quantity}
                                        </td>

                                        <td className="px-5 py-5 text-center font-semibold">
                                            Rs. {money(
                                                Number(item.price) *
                                                Number(item.quantity)
                                            )}
                                        </td>
                                    </tr>
                                ))}

                                {items.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="4"
                                            className="px-5 py-8 text-center text-gray-500"
                                        >
                                            No products found for this order.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    <div className="border border-gray-200 p-[30px]">
                        <h2 className="font-serif font-bold text-[26px] text-[#222] mb-[20px]">
                            Shipping Details
                        </h2>

                        <div className="space-y-3 text-[15px] text-gray-600">
                            <p>
                                <strong className="text-[#222]">Name:</strong>{" "}
                                {address.name || "N/A"}
                            </p>

                            <p>
                                <strong className="text-[#222]">Email:</strong>{" "}
                                {address.email || "N/A"}
                            </p>

                            <p>
                                <strong className="text-[#222]">Phone:</strong>{" "}
                                {address.phone || "N/A"}
                            </p>

                            <p>
                                <strong className="text-[#222]">Address:</strong>{" "}
                                {[
                                    address.address,
                                    address.city,
                                    address.state,
                                    address.zipCode
                                ].filter(Boolean).join(", ") || "N/A"}
                            </p>
                        </div>
                    </div>

                    <div className="border border-gray-200 p-[30px]">
                        <h2 className="font-serif font-bold text-[26px] text-[#222] mb-[20px]">
                            Order Summary
                        </h2>

                        <div className="flex justify-between border-b border-gray-200 pb-4">
                            <span className="font-semibold text-[#555]">
                                Subtotal
                            </span>
                            <span>Rs. {money(order.totalAmount)}</span>
                        </div>

                        <div className="flex justify-between border-b border-gray-200 py-4">
                            <span className="font-semibold text-[#555]">
                                Shipping
                            </span>
                            <span>Free</span>
                        </div>

                        <div className="flex justify-between text-[20px] pt-4">
                            <span className="font-bold text-[#222]">Total</span>
                            <span className="font-bold text-[#c89b72]">
                                Rs. {money(order.totalAmount)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}