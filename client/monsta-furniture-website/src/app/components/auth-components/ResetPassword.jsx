
"use client";

import { useState } from "react";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import axios from "axios";
import iziToast from "izitoast";

export default function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams();

  const userId = searchParams.get("id") || params?.id;

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      iziToast.error({
        title: "Error",
        message: "Invalid reset link. Please request a new password reset link.",
        position: "topRight",
        backgroundColor: "#ffcccb",
        titleColor: "#222222",
        messageColor: "#222222",
        timeout: 4000,
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      iziToast.error({
        title: "Error",
        message: "Passwords do not match.",
        position: "topRight",
        backgroundColor: "#ffcccb",
        titleColor: "#222222",
        messageColor: "#222222",
        timeout: 4000,
      });
      return;
    }

    if (formData.password.length < 6) {
      iziToast.error({
        title: "Error",
        message: "Password must be at least 6 characters long.",
        position: "topRight",
        backgroundColor: "#ffcccb",
        titleColor: "#222222",
        messageColor: "#222222",
        timeout: 4000,
      });
      return;
    }

    if (!formData.terms) {
      iziToast.error({
        title: "Error",
        message: "Please accept the Terms and Conditions.",
        position: "topRight",
        backgroundColor: "#ffcccb",
        titleColor: "#222222",
        messageColor: "#222222",
        timeout: 4000,
      });
      return;
    }

    if (loading) return;

    setLoading(true);

    try {
      const apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;

      const response = await axios.post(
        `${apiBaseUrl}auth/reset-password/${userId}`,
        {
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }
      );

      if (response.data.status) {
        iziToast.success({
          title: "Success",
          message: response.data.message || "Password reset successfully!",
          position: "topRight",
          backgroundColor: "#90ee90",
          titleColor: "#222222",
          messageColor: "#222222",
          timeout: 3000,
          onClosed: () => router.push("/login"),
        });

        // Fallback navigation in case the toast remains open.
        setTimeout(() => {
          router.push("/login");
        }, 3000);
      } else {
        iziToast.error({
          title: "Error",
          message: response.data.message || "Unable to reset password.",
          position: "topRight",
          backgroundColor: "#ffcccb",
          titleColor: "#222222",
          messageColor: "#222222",
          timeout: 4000,
        });
      }
    } catch (err) {
      console.error("Reset password error:", err);
      console.error("Backend response:", err.response?.data);

      iziToast.error({
        title: "Error",
        message:
          err.response?.data?.message ||
          "Unable to reset password. Please try again.",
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
    <section className="bg-[#f8f9fa] py-[24px]">
      <div className="max-w-[560px] mx-auto">
        <div
          className="
            bg-white
            border
            border-[#e5e7eb]
            rounded-[10px]
            shadow-sm
            p-[40px]
          "
        >
          {/* Heading */}

          <h2 className="text-[30px] font-semibold leading-snug text-[#07142b] mb-[25px]">
            Change Password
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Email */}

            <div className="mb-[25px]">
              <label
                htmlFor="email"
                className="block text-[17px] text-[#111] mb-[10px]"
              >
                Your email
              </label>

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                required
                className="
                  w-full
                  h-[52px]
                  border
                  border-[#d1d5db]
                  rounded-[10px]
                  bg-[#f8fafc]
                  px-[14px]
                  text-[16px]
                  text-[#111]
                  outline-none
                  focus:border-[#2563eb]
                "
              />
            </div>

            {/* New Password */}

            <div className="mb-[25px]">
              <label
                htmlFor="password"
                className="block text-[17px] text-[#111] mb-[10px]"
              >
                New Password
              </label>

              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                minLength={6}
                className="
                  w-full
                  h-[52px]
                  border
                  border-[#d1d5db]
                  rounded-[10px]
                  bg-[#f8fafc]
                  px-[14px]
                  text-[16px]
                  text-[#111]
                  outline-none
                  focus:border-[#2563eb]
                "
              />
            </div>

            {/* Confirm Password */}

            <div className="mb-[25px]">
              <label
                htmlFor="confirmPassword"
                className="block text-[17px] text-[#111] mb-[10px]"
              >
                Confirm password
              </label>

              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
                minLength={6}
                className="
                  w-full
                  h-[52px]
                  border
                  border-[#d1d5db]
                  rounded-[10px]
                  bg-[#f8fafc]
                  px-[14px]
                  text-[16px]
                  text-[#111]
                  outline-none
                  focus:border-[#2563eb]
                "
              />
            </div>

            {/* Terms */}

            <div className="flex items-center gap-[15px] mb-[25px]">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                required
                className="w-[20px] h-[20px]"
              />

              <span className="text-[16px] text-[#4b5563]">
                I accept the

                <span className="ml-[5px] text-[#2563eb]">
                  Terms and Conditions
                </span>
              </span>
            </div>

            {/* Reset Button */}

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                h-[50px]
                bg-black
                text-white
                text-[16px]
                font-semibold
                rounded-[9px]
                hover:bg-[#c89b72]
                transition
                duration-300
                disabled:opacity-60
                disabled:cursor-not-allowed
              "
            >
              {loading ? "Resetting..." : "Reset password"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
