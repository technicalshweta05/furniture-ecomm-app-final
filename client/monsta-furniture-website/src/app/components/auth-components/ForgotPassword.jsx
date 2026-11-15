
"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import iziToast from "izitoast";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (loading) return;

    setLoading(true);

    try {
      const apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;

      const response = await axios.post(
        `${apiBaseUrl}auth/forgot-password`,
        { email }
      );

      if (response.data.status) {
        const successMessage =
          response.data.message ||
          "Password reset instructions have been sent to your email.";

        setSuccess(successMessage);

        iziToast.success({
          title: "Success",
          message: successMessage,
          position: "topRight",
          backgroundColor: "#90ee90",
          titleColor: "#222222",
          messageColor: "#222222",
          timeout: 4000,
        });
      } else {
        const errorMessage =
          response.data.message ||
          "Unable to send the reset link. Please try again.";

        setError(errorMessage);

        iziToast.error({
          title: "Error",
          message: errorMessage,
          position: "topRight",
          backgroundColor: "#ffcccb",
          titleColor: "#222222",
          messageColor: "#222222",
          timeout: 4000,
        });
      }
    } catch (err) {
      console.error("Forgot password error:", err);
      console.error("Backend response:", err.response?.data);

      const errorMessage =
        err.response?.data?.message ||
        "Unable to send the reset link. Please try again.";

      setError(errorMessage);

      iziToast.error({
        title: "Error",
        message: errorMessage,
        position: "topRight",
        backgroundColor: "#ffcccb",
        titleColor: "#222222",
        messageColor: "#222222",
        timeout: 4000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white py-[60px]">
      <div className="max-w-[600px] mx-auto px-[40px]">
        {/* Heading */}

        <h2 className="text-[20px] font-semibold leading-snug text-[#111] mb-[25px]">
          Reset your password
        </h2>

        {/* Description */}

        <p className="text-[18px] text-[#374151] leading-[32px] mb-[50px]">
          Enter your email and we'll send you a link to reset your password.
        </p>

        {/* Success Message */}

        {success && (
          <div className="mb-[20px] border border-green-300 bg-green-50 text-green-700 px-4 py-3 text-[14px]">
            {success}
          </div>
        )}

        {/* Error Message */}

        {error && (
          <div className="mb-[20px] border border-red-300 bg-red-50 text-red-600 px-4 py-3 text-[14px]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}

          <div className="mb-[45px]">
            <label
              htmlFor="email"
              className="block text-[17px] font-medium text-[#111] mb-[12px]"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              required
              autoComplete="email"
              className="
                w-full
                h-[51px]
                border
                border-[#111]
                rounded-[9px]
                px-[15px]
                text-[16px]
                text-[#333]
                outline-none
                focus:border-[#c89b72]
              "
            />
          </div>

          {/* Reset Button */}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              h-[50px]
              rounded-full
              bg-[#020711]
              text-white
              text-[16px]
              font-semibold
              hover:bg-[#c89b72]
              transition
              duration-300
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Sending..." : "Reset your password"}
          </button>
        </form>

        {/* Register Link */}

        <p className="text-[17px] text-[#4b5563] mt-[35px]">
          Don't have an account?

          <Link
            href="/register"
            className="
              ml-[5px]
              font-semibold
              text-[#111]
              hover:text-[#c89b72]
              transition
              duration-300
            "
          >
            Get access →
          </Link>
        </p>
      </div>
    </section>
  );
}
