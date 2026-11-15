
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import iziToast from "izitoast";

export default function LoginForm() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (loading) return;

    setLoading(true);

    try {
      const apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;

      const response = await axios.post(
        `${apiBaseUrl}auth/login`,
        formData
      );

      if (response.data.status) {
        const { token, data } = response.data;

        // Save authentication details after successful login
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(data));
        localStorage.setItem("isLoggedIn", "true");

        window.dispatchEvent(
          new Event("loginStatusChanged")
        );

        iziToast.success({
          title: "Success",
          message: response.data.message || "Login successful!",
          position: "topRight",
          backgroundColor: "#90ee90",
          titleColor: "#222222",
          messageColor: "#222222",
          timeout: 3000,
        });

        router.push("/dashboard");
      } else {
        const errorMessage =
          response.data.message || "Invalid email or password.";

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
      console.error("Login error:", err);
      console.error("Backend response:", err.response?.data);

      const errorMessage =
        err.response?.data?.message ||
        "Unable to login. Please try again.";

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
      <div className="max-w-[600px] mx-auto px-4">
        <h2 className="font-serif font-bold text-[30px] leading-snug text-[#222] mb-[30px]">
          Login
        </h2>

        {error && (
          <div className="mb-[20px] border border-red-300 bg-red-50 text-red-600 px-4 py-3 text-[14px]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-[20px]">
            <label className="block text-[16px] font-semibold text-[#222] mb-[10px]">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address *"
              required
              autoComplete="email"
              className="
                w-full
                h-[50px]
                border
                border-[#e5e5e5]
                px-[15px]
                text-[15px]
                text-[#555]
                outline-none
                focus:border-[#c89b72]
              "
            />
          </div>

          {/* Password */}
          <div className="mb-[15px]">
            <label className="block text-[16px] font-semibold text-[#222] mb-[10px]">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password *"
              required
              autoComplete="current-password"
              className="
                w-full
                h-[50px]
                border
                border-[#e5e5e5]
                px-[15px]
                text-[15px]
                text-[#555]
                outline-none
                focus:border-[#c89b72]
              "
            />
          </div>

          {/* Forgot Password */}
          <div className="mb-[25px]">
            <Link
              href="/forgot-password"
              className="
                text-[15px]
                text-[#555]
                hover:text-[#c89b72]
                transition
                duration-300
              "
            >
              Forgot Password?
            </Link>
          </div>

          

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-[140px]
              h-[50px]
              bg-[#222]
              text-white
              text-[15px]
              font-semibold
              transition
              duration-300
              hover:bg-[#c89b72]
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </section>
  );
}
