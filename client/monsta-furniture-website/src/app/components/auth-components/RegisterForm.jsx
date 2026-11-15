
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import iziToast from "izitoast";

export default function RegisterForm() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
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
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_APIBASEURL;

      const response = await axios.post(
        `${apiBaseUrl}auth/register`,
        formData
      );

      if (response.data.status) {
        iziToast.success({
          title: "Success",
          message: response.data.message || "Registration successful!",
          position: "topRight",
          backgroundColor: "#90ee90",
          titleColor: "#222222",
          messageColor: "#222222",
          timeout: 3000,
        });

        setFormData({
          name: "",
          email: "",
          password: "",
          phone: "",
          address: "",
        });

        router.push("/login");
      } else {
        const errorMessage =
          response.data.message || "Registration failed.";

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
      const errorMessage =
        err.response?.data?.message ||
        (err.response?.data?.errors
          ? err.response.data.errors.map((item) => item.message).join(", ")
          : null) ||
        "Unable to register. Please try again.";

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
          Register
        </h2>

        {error && (
          <div className="mb-[20px] border border-red-300 bg-red-50 text-red-600 px-4 py-3 text-[14px]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-[20px]">
            <label className="block text-[16px] font-semibold text-[#222] mb-[10px]">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name *"
              required
              minLength={3}
              maxLength={100}
              className="w-full h-[50px] border border-[#e5e5e5] px-[15px] text-[15px] text-[#555] outline-none focus:border-[#c89b72]"
            />
          </div>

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
              className="w-full h-[50px] border border-[#e5e5e5] px-[15px] text-[15px] text-[#555] outline-none focus:border-[#c89b72]"
            />
          </div>

          {/* Password */}
          <div className="mb-[20px]">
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
              minLength={6}
              autoComplete="new-password"
              className="w-full h-[50px] border border-[#e5e5e5] px-[15px] text-[15px] text-[#555] outline-none focus:border-[#c89b72]"
            />
          </div>

          {/* Phone */}
          <div className="mb-[20px]">
            <label className="block text-[16px] font-semibold text-[#222] mb-[10px]">
              Phone
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone *"
              required
              pattern="[0-9]{10}"
              maxLength={10}
              title="Enter a valid 10-digit phone number"
              className="w-full h-[50px] border border-[#e5e5e5] px-[15px] text-[15px] text-[#555] outline-none focus:border-[#c89b72]"
            />
          </div>

          {/* Address */}
          <div className="mb-[25px]">
            <label className="block text-[16px] font-semibold text-[#222] mb-[10px]">
              Address
            </label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address *"
              required
              minLength={10}
              maxLength={200}
              rows="5"
              className="w-full border border-[#e5e5e5] px-[15px] py-[14px] text-[15px] text-[#555] outline-none resize-none focus:border-[#c89b72]"
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-[140px] h-[50px] bg-[#222] text-white text-[15px] font-semibold transition duration-300 hover:bg-[#c89b72] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </section>
  );
}
