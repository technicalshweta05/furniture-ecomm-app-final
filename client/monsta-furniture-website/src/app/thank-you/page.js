
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ThankYouPage() {
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      // First, retrieve the most recently placed order.
      const latestOrder = localStorage.getItem("latestOrder");

      if (latestOrder) {
        setOrder(JSON.parse(latestOrder));
      } else {
        // Fallback: use the latest entry from the orders list.
        const savedOrders = JSON.parse(
          localStorage.getItem("orders") || "[]"
        );

        if (Array.isArray(savedOrders) && savedOrders.length > 0) {
          setOrder(savedOrders[0]);
        }
      }
    } catch (error) {
      console.error("Unable to retrieve order:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-white px-4">
        <p className="text-gray-600">Loading your order details...</p>
      </section>
    );
  }

  if (!order) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-white px-4 py-16">
        <div className="w-full max-w-xl border border-gray-200 p-8 text-center sm:p-12">
          <h1 className="font-serif text-3xl font-bold text-[#222]">
            No Order Details Found
          </h1>

          <p className="mt-4 text-gray-600">
            We could not find the order details in your browser. If you
            already placed an order, please check your account or contact
            customer support before placing it again.
          </p>

          <Link
            href="/"
            className="mt-7 inline-block bg-[#c89b72] px-8 py-3 font-semibold text-white transition hover:bg-[#222]"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </section>
    );
  }

  // Support the different property names that may exist in saved orders.
  const orderItems = Array.isArray(order.orderItems)
    ? order.orderItems
    : Array.isArray(order.items)
      ? order.items
      : Array.isArray(order.products)
        ? order.products
        : [];

  const orderId = order._id || order.id || "";

  const totalAmount = Number(
    order.totalAmount ?? order.total ?? 0
  );

  const shippingAddress =
    order.shippingAddress || order.customer || {};

  const paymentMethod = String(
    order.paymentMethod || "cod"
  ).toLowerCase();

  const paymentStatus = String(
    order.paymentStatus || "pending"
  ).toLowerCase();

  const orderStatus = String(
    order.orderStatus || order.status || "processing"
  );

  const customerName =
    shippingAddress.name ||
    [
      shippingAddress.firstName,
      shippingAddress.lastName,
    ]
      .filter(Boolean)
      .join(" ") ||
    "Customer";

  const orderDate = order.createdAt || order.date;

  const formattedDate = orderDate
    ? new Date(orderDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Just now";

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  return (
    <main className="bg-white">
      {/* Page heading */}
      <section className="border-b border-gray-200 bg-[#f8f5f1] px-4 py-12 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#222] sm:text-4xl">
          Order Confirmation
        </h1>

        <div className="mt-3 flex items-center justify-center gap-2 text-sm text-gray-600">
          <Link href="/" className="transition hover:text-[#c89b72]">
            Home
          </Link>

          <span className="text-[#c89b72]">&gt;</span>

          <span className="text-[#c89b72]">Thank You</span>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Success message */}
        <div className="mb-10 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-10 w-10 text-green-600"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 12.5l4.5 4.5L19 7"
              />
            </svg>
          </div>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#222]">
            Thank You for Your Order!
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Hi {customerName}, thank you for shopping with us. Your order
            details are shown below.
          </p>
        </div>

        {/* Order information */}
        <div className="mb-8 grid grid-cols-1 gap-4 border border-gray-200 p-5 sm:grid-cols-3 sm:p-6">
          <div>
            <p className="text-sm text-gray-500">Order Number</p>

            <p className="mt-2 break-all font-semibold text-[#222]">
              {orderId || "Unavailable"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Order Date</p>

            <p className="mt-2 font-semibold text-[#222]">
              {formattedDate}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Order Status</p>

            <p className="mt-2 font-semibold capitalize text-[#c89b72]">
              {orderStatus}
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="border border-gray-200">
          <div className="border-b border-gray-200 px-5 py-4 sm:px-6">
            <h3 className="font-serif text-xl font-bold text-[#222]">
              Order Details
            </h3>
          </div>

          {orderItems.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {orderItems.map((item, index) => {
                const productName =
                  item.productName ||
                  item.name ||
                  item.title ||
                  "Product";

                const quantity = Number(
                  item.quantity ?? item.qty ?? 1
                );

                const price = Number(
                  item.price ?? item.productPrice ?? 0
                );

                return (
                  <div
                    key={item._id || item.id || index}
                    className="flex items-start justify-between gap-4 px-5 py-5 sm:px-6"
                  >
                    <div className="min-w-0">
                      <p className="break-words font-medium text-[#222]">
                        {productName}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Quantity: {quantity}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Price: {formatPrice(price)}
                      </p>
                    </div>

                    <p className="shrink-0 font-semibold text-[#222]">
                      {formatPrice(price * quantity)}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-5 py-6 text-sm text-gray-600 sm:px-6">
              Your order was saved, but product details are not available
              in the saved order information.
            </div>
          )}

          {/* Total */}
          <div className="flex items-center justify-between border-t border-gray-200 bg-[#f8f5f1] px-5 py-5 sm:px-6">
            <span className="text-lg font-semibold text-[#222]">
              Order Total
            </span>

            <span className="text-xl font-bold text-[#c89b72]">
              {formatPrice(totalAmount)}
            </span>
          </div>
        </div>

        {/* Payment details */}
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div className="border border-gray-200 p-5 sm:p-6">
            <h3 className="font-serif text-xl font-bold text-[#222]">
              Payment Information
            </h3>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Payment Method</span>

                <span className="font-medium capitalize text-[#222]">
                  {paymentMethod === "online"
                    ? "Online Payment"
                    : "Cash on Delivery"}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Payment Status</span>

                <span className="font-medium capitalize text-[#222]">
                  {paymentStatus}
                </span>
              </div>

              {order.razorpayPaymentId && (
                <div>
                  <p className="text-gray-500">Payment Reference</p>

                  <p className="mt-1 break-all font-medium text-[#222]">
                    {order.razorpayPaymentId}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Shipping address */}
          <div className="border border-gray-200 p-5 sm:p-6">
            <h3 className="font-serif text-xl font-bold text-[#222]">
              Shipping Address
            </h3>

            <div className="mt-5 space-y-2 text-sm text-gray-600">
              <p className="font-medium text-[#222]">{customerName}</p>

              {shippingAddress.address && (
                <p>{shippingAddress.address}</p>
              )}

              {(shippingAddress.city || shippingAddress.state) && (
                <p>
                  {[shippingAddress.city, shippingAddress.state]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              )}

              {shippingAddress.zipCode && (
                <p>PIN Code: {shippingAddress.zipCode}</p>
              )}

              {shippingAddress.phone && (
                <p>Phone: {shippingAddress.phone}</p>
              )}

              {shippingAddress.email && (
                <p className="break-words">
                  Email: {shippingAddress.email}
                </p>
              )}

              {!shippingAddress.address &&
                !shippingAddress.city &&
                !shippingAddress.phone &&
                !shippingAddress.email && (
                  <p>Shipping address details are unavailable.</p>
                )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[52px] items-center justify-center bg-[#c89b72] px-8 py-4 text-center font-semibold text-white transition hover:bg-[#222]"
          >
            CONTINUE SHOPPING
          </Link>

          {orderId && (
            <Link
              href={`/order-details/${orderId}`}
              className="inline-flex min-h-[52px] items-center justify-center border border-[#222] px-8 py-4 text-center font-semibold text-[#222] transition hover:bg-[#222] hover:text-white"
            >
              VIEW ORDER DETAILS
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
