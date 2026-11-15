
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { useCart } from "@/context/CartContext";

const API = process.env.NEXT_PUBLIC_APIBASEURL;

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};

async function showToast(message, type = "info") {
  if (typeof window === "undefined") return;

  try {
    const module = await import("izitoast");
    const iziToast = module.default || module;

    iziToast[type]({
      title:
        type === "error"
          ? "Error"
          : type === "success"
          ? "Success"
          : "Notice",
      message,
      position: "topRight",
      timeout: 4000,
    });
  } catch {
    window.alert(message);
  }
}

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }

    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => {
        resolve(Boolean(window.Razorpay));
      });

      existingScript.addEventListener("error", () => {
        resolve(false);
      });

      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
}

export default function CheckoutClient() {
  const router = useRouter();
  const { cartItems, cartTotal, clearCart } = useCart();

  const [formData, setFormData] = useState(initialForm);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalAmount = Number(cartTotal || 0);

  const getToken = () => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem("token") || "";
  };

  const getHeaders = () => ({
    Authorization: `Bearer ${getToken()}`,
    "Content-Type": "application/json",
  });

  const getApiUrl = (endpoint) => {
    if (!API) {
      throw new Error(
        "API URL is missing. Check NEXT_PUBLIC_APIBASEURL in .env.local."
      );
    }

    return `${API.replace(/\/+$/, "")}/${endpoint.replace(/^\/+/, "")}`;
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const validateCheckout = () => {
    if (!getToken()) {
      showToast("Please log in before placing your order.", "error");
      router.push("/login");
      return false;
    }

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      showToast("Your cart is empty.", "error");
      return false;
    }

    if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
      showToast("Your order total is invalid.", "error");
      return false;
    }

    const requiredFields = [
      ["name", "Full name"],
      ["email", "Email"],
      ["phone", "Phone number"],
      ["address", "Address"],
      ["city", "City"],
      ["state", "State"],
      ["pincode", "PIN code"],
    ];

    for (const [key, label] of requiredFields) {
      if (!String(formData[key] || "").trim()) {
        showToast(`Please enter your ${label.toLowerCase()}.`, "error");
        return false;
      }
    }

    return true;
  };

  const saveOrderLocally = (order) => {
    localStorage.setItem("latestOrder", JSON.stringify(order));

    const existingOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    localStorage.setItem(
      "orders",
      JSON.stringify([order, ...existingOrders])
    );
  };

  const finishOrder = (order) => {
    saveOrderLocally(order);

    try {
      clearCart();
    } catch (error) {
      console.error("Cart clearing error:", error);
    }

    router.push("/thank-you");
  };

  // Cash on Delivery
  const handleCOD = async () => {
    try {
      setIsSubmitting(true);

      const response = await axios.post(
        getApiUrl("order/place-order"),
        {
          orderItems: cartItems,
          shippingAddress: formData,
          paymentMethod: "cod",
          totalAmount,
        },
        {
          headers: getHeaders(),
        }
      );

      if (response.data?.status === false) {
        throw new Error(
          response.data.message || "Unable to place your order."
        );
      }

      const savedOrder = {
        ...(response.data?.data || {}),
        orderItems: response.data?.data?.orderItems || cartItems,
        shippingAddress:
          response.data?.data?.shippingAddress || formData,
        paymentMethod: "cod",
        totalAmount,
      };

      finishOrder(savedOrder);

      showToast("Your order has been placed successfully.", "success");
    } catch (error) {
      console.error(
        "COD order error:",
        error.response?.data || error.message
      );

      showToast(
        error.response?.data?.message ||
          error.message ||
          "Unable to place your order.",
        "error"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Razorpay Online Payment
  const handleOnlinePayment = async () => {
    let paymentWindowOpened = false;

    try {
      setIsSubmitting(true);

      // Load Razorpay checkout.js in the browser.
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded || !window.Razorpay) {
        throw new Error(
          "Razorpay could not load. Check your internet connection and try again."
        );
      }

      // Step 1: Create an order on your backend.
      const createResponse = await axios.post(
        getApiUrl("order/create-razorpay-order"),
        {
          totalAmount,
        },
        {
          headers: getHeaders(),
        }
      );

      const razorpayOrder = createResponse.data?.data;

      if (
        createResponse.data?.status === false ||
        !razorpayOrder?.id ||
        !razorpayOrder?.key
      ) {
        throw new Error(
          createResponse.data?.message ||
            "The server did not return a valid Razorpay order."
        );
      }

      // Step 2: Open Razorpay checkout.
      const options = {
        key: razorpayOrder.key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency || "INR",
        name: "Your Store",
        description: "Order payment",
        order_id: razorpayOrder.id,

        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },

        notes: {
          shippingCity: formData.city,
        },

        theme: {
          color: "#2563eb",
        },

        modal: {
          ondismiss: () => {
            if (paymentWindowOpened) {
              setIsSubmitting(false);
            }
          },
        },

        // Step 3: Verify payment on your backend.
        handler: async (paymentResponse) => {
          try {
            console.log(
              "Razorpay payment response received:",
              {
                orderId: paymentResponse.razorpay_order_id,
                paymentId: paymentResponse.razorpay_payment_id,
                signatureReceived: Boolean(
                  paymentResponse.razorpay_signature
                ),
              }
            );

            const verifyResponse = await axios.post(
              getApiUrl("order/verify-razorpay-payment"),
              {
                razorpay_order_id:
                  paymentResponse.razorpay_order_id,
                razorpay_payment_id:
                  paymentResponse.razorpay_payment_id,
                razorpay_signature:
                  paymentResponse.razorpay_signature,
                orderItems: cartItems,
                shippingAddress: formData,
                totalAmount,
              },
              {
                headers: getHeaders(),
              }
            );

            if (
              verifyResponse.data?.status === false ||
              !verifyResponse.data?.data
            ) {
              throw new Error(
                verifyResponse.data?.message ||
                  "Payment verification failed."
              );
            }

            const savedOrder = {
              ...(verifyResponse.data.data || {}),
              orderItems:
                verifyResponse.data.data.orderItems || cartItems,
              shippingAddress:
                verifyResponse.data.data.shippingAddress ||
                formData,
              paymentMethod: "online",
              paymentStatus: "success",
              totalAmount,
              razorpayPaymentId:
                paymentResponse.razorpay_payment_id,
              razorpayOrderId:
                paymentResponse.razorpay_order_id,
            };

            finishOrder(savedOrder);

            showToast(
              "Payment successful! Your order has been placed.",
              "success"
            );
          } catch (error) {
            console.error(
              "Payment verification/order saving error:",
              error.response?.data || error.message
            );

            showToast(
              error.response?.data?.message ||
                error.message ||
                "Payment was received, but order verification failed. Please contact support and keep your payment ID.",
              "error"
            );
          } finally {
            setIsSubmitting(false);
          }
        },
      };

      const razorpayInstance = new window.Razorpay(options);

      // Log the exact reason if Razorpay reports a payment failure.
      razorpayInstance.on("payment.failed", (response) => {
        console.error("Razorpay payment failed:", {
          code: response.error?.code,
          description: response.error?.description,
          reason: response.error?.reason,
          step: response.error?.step,
          metadata: response.error?.metadata,
        });

        showToast(
          response.error?.description ||
            "Payment failed. Please try again.",
          "error"
        );

        setIsSubmitting(false);
      });

      paymentWindowOpened = true;
      razorpayInstance.open();
    } catch (error) {
      console.error(
        "Online payment initiation error:",
        error.response?.data || error.message
      );

      showToast(
        error.response?.data?.message ||
          error.message ||
          "Unable to start online payment.",
        "error"
      );

      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateCheckout()) return;

    if (isSubmitting) return;

    if (paymentMethod === "cod") {
      await handleCOD();
    } else {
      await handleOnlinePayment();
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <Link
            href="/cart"
            className="text-sm text-blue-600 hover:underline"
          >
            ← Back to cart
          </Link>

          <h1 className="mt-4 text-3xl font-bold text-gray-900">
            Checkout
          </h1>

          <p className="mt-2 text-gray-600">
            Enter your delivery details and select a payment method.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-8 lg:grid-cols-3"
        >
          <section className="space-y-6 lg:col-span-2">
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xl font-semibold">
                Shipping information
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    name: "name",
                    label: "Full name",
                    type: "text",
                  },
                  {
                    name: "email",
                    label: "Email address",
                    type: "email",
                  },
                  {
                    name: "phone",
                    label: "Phone number",
                    type: "tel",
                  },
                  {
                    name: "pincode",
                    label: "PIN code",
                    type: "text",
                  },
                  {
                    name: "city",
                    label: "City",
                    type: "text",
                  },
                  {
                    name: "state",
                    label: "State",
                    type: "text",
                  },
                ].map((field) => (
                  <div key={field.name}>
                    <label
                      htmlFor={field.name}
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      {field.label}
                    </label>

                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={formData[field.name]}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>
                ))}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="address"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Complete delivery address
                  </label>

                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xl font-semibold">
                Payment method
              </h2>

              <label className="mb-3 flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(event) =>
                    setPaymentMethod(event.target.value)
                  }
                />

                <div>
                  <p className="font-medium">Cash on Delivery</p>
                  <p className="text-sm text-gray-500">
                    Pay when your order arrives.
                  </p>
                </div>
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={(event) =>
                    setPaymentMethod(event.target.value)
                  }
                />

                <div>
                  <p className="font-medium">
                    Pay Online with Razorpay
                  </p>
                  <p className="text-sm text-gray-500">
                    Use the available payment options in Razorpay
                    Test Mode.
                  </p>
                </div>
              </label>
            </div>
          </section>

          <aside className="h-fit rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-semibold">
              Order summary
            </h2>

            <div className="mb-4 flex justify-between text-gray-600">
              <span>Items</span>
              <span>{cartItems?.length || 0}</span>
            </div>

            <div className="mb-4 flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>

            <div className="mb-5 flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>Calculated by store</span>
            </div>

            <div className="mb-6 flex justify-between border-t pt-4 text-lg font-bold">
              <span>Total</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>

            <button
              type="submit"
              disabled={
                isSubmitting ||
                !cartItems ||
                cartItems.length === 0
              }
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Please wait..."
                : paymentMethod === "cod"
                ? "Place Order"
                : "Pay Now"}
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              Online payments are verified by the server before
              the order is confirmed.
            </p>
          </aside>
        </form>
      </div>
    </main>
  );
}
