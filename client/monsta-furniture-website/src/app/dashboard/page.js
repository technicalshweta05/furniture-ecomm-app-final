"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import iziToast from "izitoast";

export default function DashboardPage() {
    const router = useRouter();

    const [activeTab, setActiveTab] = useState("dashboard");
    const [user, setUser] = useState(null);

    // Customer orders
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(false);
    const [ordersError, setOrdersError] = useState("");

    const [profileData, setProfileData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        const savedUser = localStorage.getItem("user");

        if (!isLoggedIn || !savedUser) {
            router.push("/login");
            return;
        }

        try {
            const parsedUser = JSON.parse(savedUser);

            setUser(parsedUser);

            setProfileData({
                name: parsedUser.name || "",
                email: parsedUser.email || "",
                phone: parsedUser.phone || "",
                address: parsedUser.address || "",
            });
        } catch (error) {
            console.error("Unable to load user data:", error);

            localStorage.removeItem("user");
            localStorage.removeItem("token");
            localStorage.removeItem("isLoggedIn");

            router.push("/login");
        }
    }, [router]);

    // FETCH CUSTOMER ORDERS
    const fetchOrders = async () => {
        try {
            setOrdersLoading(true);
            setOrdersError("");

            const token = localStorage.getItem("token");

            if (!token) {
                setOrdersError("Please log in again to view your orders.");
                return;
            }

            const response = await axios.get(
                `${process.env.NEXT_PUBLIC_APIBASEURL}order/get-orders`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (response.data.status) {
                setOrders(response.data.data || []);
            } else {
                setOrdersError(response.data.message || "Unable to fetch orders.");
            }
        } catch (error) {
            console.error("Fetch customer orders error:", error.response?.data || error);
            setOrdersError(
                error.response?.data?.message ||
                "Unable to load your orders. Please try again."
            );
        } finally {
            setOrdersLoading(false);
        }
    };

    // Load orders after the logged-in user's details are available
    useEffect(() => {
        if (user) {
            fetchOrders();
        }
    }, [user]);

    // FORMAT ORDER DATE
    const formatOrderDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // GET TOTAL ITEM QUANTITY
    const getOrderQuantity = (items = []) => {
        return items.reduce(
            (total, item) => total + Number(item.quantity || 1),
            0
        );
    };

    // ORDER STATUS COLOR
    const getOrderStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case "delivered":
                return "text-green-600";
            case "cancelled":
            case "failed":
                return "text-red-500";
            case "processing":
            case "success":
                return "text-blue-600";
            case "pending":
                return "text-yellow-600";
            default:
                return "text-gray-600";
        }
    };

    // LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        window.dispatchEvent(new Event("loginStatusChanged"));

        router.push("/login");
    };

    // PROFILE CHANGE
    const handleProfileChange = (e) => {
        setProfileData({
            ...profileData,
            [e.target.name]: e.target.value,
        });
    };

    // UPDATE PROFILE
    const handleProfileSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                iziToast.error({
                    title: "Error",
                    message: "Please log in again.",
                    position: "topRight",
                    backgroundColor: "#ffcccb",
                    titleColor: "#222",
                    messageColor: "#222",
                });
                return;
            }

            const res = await axios.post(
                `${process.env.NEXT_PUBLIC_APIBASEURL}auth/update-profile`,
                profileData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (res.data.status && res.data.data) {
                const updatedUser = {
                    ...user,
                    ...res.data.data,
                };

                localStorage.setItem(
                    "user",
                    JSON.stringify(updatedUser)
                );

                setUser(updatedUser);

                setProfileData({
                    name: updatedUser.name || "",
                    email: updatedUser.email || "",
                    phone: updatedUser.phone || "",
                    address: updatedUser.address || "",
                });

                iziToast.success({
                    title: "Success",
                    message:
                        res.data.message ||
                        "Profile updated successfully!",
                    position: "topRight",
                    backgroundColor: "#90ee90",
                    titleColor: "#222",
                    messageColor: "#222",
                });
            } else {
                iziToast.error({
                    title: "Error",
                    message:
                        res.data.message ||
                        "Unable to update profile.",
                    position: "topRight",
                    backgroundColor: "#ffcccb",
                    titleColor: "#222",
                    messageColor: "#222",
                });
            }
        } catch (error) {
            console.error(
                "Profile update error:",
                error.response?.data || error
            );

            iziToast.error({
                title: "Error",
                message:
                    error.response?.data?.message ||
                    "Unable to update profile. Please try again.",
                position: "topRight",
                backgroundColor: "#ffcccb",
                titleColor: "#222",
                messageColor: "#222",
            });
        }
    };

    // PASSWORD CHANGE INPUTS
    const handlePasswordChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value,
        });
    };

    // CHANGE PASSWORD
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        if (
            passwordData.newPassword !==
            passwordData.confirmPassword
        ) {
            iziToast.error({
                title: "Error",
                message: "New passwords do not match.",
                position: "topRight",
                backgroundColor: "#ffcccb",
                titleColor: "#222",
                messageColor: "#222",
            });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            iziToast.error({
                title: "Error",
                message: "Password must be at least 6 characters.",
                position: "topRight",
                backgroundColor: "#ffcccb",
                titleColor: "#222",
                messageColor: "#222",
            });
            return;
        }

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                iziToast.error({
                    title: "Error",
                    message: "Please log in again.",
                    position: "topRight",
                    backgroundColor: "#ffcccb",
                    titleColor: "#222",
                    messageColor: "#222",
                });
                return;
            }

            const res = await axios.post(
                `${process.env.NEXT_PUBLIC_APIBASEURL}auth/change-password`,
                {
                    oldPassword: passwordData.currentPassword,
                    newPassword: passwordData.newPassword,
                    confirmPassword: passwordData.confirmPassword,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (res.data.status) {
                setPasswordData({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                });

                iziToast.success({
                    title: "Success",
                    message:
                        res.data.message ||
                        "Password changed successfully!",
                    position: "topRight",
                    backgroundColor: "#90ee90",
                    titleColor: "#222",
                    messageColor: "#222",
                });
            } else {
                iziToast.error({
                    title: "Error",
                    message:
                        res.data.message ||
                        "Unable to change password.",
                    position: "topRight",
                    backgroundColor: "#ffcccb",
                    titleColor: "#222",
                    messageColor: "#222",
                });
            }
        } catch (error) {
            console.error(
                "Change password error:",
                error.response?.data || error
            );

            iziToast.error({
                title: "Error",
                message:
                    error.response?.data?.message ||
                    "Unable to change password. Please try again.",
                position: "topRight",
                backgroundColor: "#ffcccb",
                titleColor: "#222",
                messageColor: "#222",
            });
        }
    };

    if (!user) {
        return null;
    }

    return (
        <section className="bg-white min-h-screen">

            {/* PAGE HEADING */}
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="text-center py-[50px] border-b border-gray-200">
                    <h1 className="font-serif font-bold text-[42px] leading-snug text-[#222]">
                        My Dashboard
                    </h1>

                    <div className="flex justify-center items-center gap-3 mt-2 text-[15px]">
                        <span className="text-[#222]">Home</span>
                        <span className="text-[#c89b72]">&gt;</span>
                        <span className="text-[#c89b72]">
                            My Dashboard
                        </span>
                    </div>
                </div>
            </div>

            {/* DASHBOARD CONTENT */}
            <div className="max-w-[1400px] mx-auto px-4 py-[50px]">
                <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-[30px]">

                    {/* LEFT SIDEBAR */}
                    <div className="flex flex-col gap-[6px]">

                        <button
                            onClick={() => setActiveTab("dashboard")}
                            className={`h-[52px] px-[20px] text-left font-semibold transition ${
                                activeTab === "dashboard"
                                    ? "bg-[#c89b72] text-white"
                                    : "bg-[#222] text-white hover:bg-[#c89b72]"
                            }`}
                        >
                            My Dashboard
                        </button>

                        <button
                            onClick={() => {
                                setActiveTab("orders");
                                fetchOrders();
                            }}
                            className={`h-[52px] px-[20px] text-left font-semibold transition ${
                                activeTab === "orders"
                                    ? "bg-[#c89b72] text-white"
                                    : "bg-[#222] text-white hover:bg-[#c89b72]"
                            }`}
                        >
                            Orders
                        </button>

                        <button
                            onClick={() => setActiveTab("addresses")}
                            className={`h-[52px] px-[20px] text-left font-semibold transition ${
                                activeTab === "addresses"
                                    ? "bg-[#c89b72] text-white"
                                    : "bg-[#222] text-white hover:bg-[#c89b72]"
                            }`}
                        >
                            Addresses
                        </button>

                        <button
                            onClick={() => setActiveTab("profile")}
                            className={`h-[52px] px-[20px] text-left font-semibold transition ${
                                activeTab === "profile"
                                    ? "bg-[#c89b72] text-white"
                                    : "bg-[#222] text-white hover:bg-[#c89b72]"
                            }`}
                        >
                            My Profile
                        </button>

                        <button
                            onClick={() => setActiveTab("password")}
                            className={`h-[52px] px-[20px] text-left font-semibold transition ${
                                activeTab === "password"
                                    ? "bg-[#c89b72] text-white"
                                    : "bg-[#222] text-white hover:bg-[#c89b72]"
                            }`}
                        >
                            Change Password
                        </button>

                        <button
                            onClick={handleLogout}
                            className="h-[52px] px-[20px] text-left font-semibold bg-[#222] text-white hover:bg-red-600 transition"
                        >
                            Logout
                        </button>

                    </div>

                    {/* RIGHT CONTENT */}
                    <div>

                        {/* MY DASHBOARD */}
                        {activeTab === "dashboard" && (
                            <div>
                                <h2 className="font-serif font-bold text-[32px] text-[#222] mb-[20px]">
                                    My Dashboard
                                </h2>

                                <p className="text-[17px] text-gray-600 leading-8">
                                    From your account dashboard, you can
                                    easily check & view your{" "}

                                    <button
                                        onClick={() => {
                                            setActiveTab("orders");
                                            fetchOrders();
                                        }}
                                        className="font-semibold text-[#222] hover:text-[#c89b72]"
                                    >
                                        recent orders
                                    </button>

                                    , manage your{" "}

                                    <button
                                        onClick={() => setActiveTab("addresses")}
                                        className="font-semibold text-[#222] hover:text-[#c89b72]"
                                    >
                                        shipping and billing addresses
                                    </button>

                                    {" "}and{" "}

                                    <button
                                        onClick={() => setActiveTab("password")}
                                        className="font-semibold text-[#222] hover:text-[#c89b72]"
                                    >
                                        Edit your password and account details
                                    </button>

                                    .
                                </p>
                            </div>
                        )}

                        {/* ORDERS */}
                        {activeTab === "orders" && (
                            <div>
                                <div className="flex justify-between items-center flex-wrap gap-3 mb-[25px]">
                                    <h2 className="font-serif font-bold text-[32px] text-[#222]">
                                        Orders
                                    </h2>

                                    <button
                                        onClick={fetchOrders}
                                        disabled={ordersLoading}
                                        className="bg-[#222] text-white px-5 py-2 hover:bg-[#c89b72] transition disabled:opacity-60"
                                    >
                                        {ordersLoading ? "Loading..." : "Refresh Orders"}
                                    </button>
                                </div>

                                <div className="w-full overflow-x-auto">
                                    <table className="w-full border border-gray-200 border-collapse min-w-[750px]">
                                        <thead>
                                            <tr className="border-b border-gray-300">
                                                <th className="border-r border-gray-200 px-5 py-4 text-center font-serif font-bold text-[#222]">
                                                    Order
                                                </th>

                                                <th className="border-r border-gray-200 px-5 py-4 text-center font-serif font-bold text-[#222]">
                                                    Date
                                                </th>

                                                <th className="border-r border-gray-200 px-5 py-4 text-center font-serif font-bold text-[#222]">
                                                    Status
                                                </th>

                                                <th className="border-r border-gray-200 px-5 py-4 text-center font-serif font-bold text-[#222]">
                                                    Total
                                                </th>

                                                <th className="px-5 py-4 text-center font-serif font-bold text-[#222]">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {ordersLoading ? (
                                                <tr>
                                                    <td colSpan="5" className="px-5 py-10 text-center text-gray-500">
                                                        Loading your orders...
                                                    </td>
                                                </tr>
                                            ) : ordersError ? (
                                                <tr>
                                                    <td colSpan="5" className="px-5 py-10 text-center text-red-500">
                                                        {ordersError}
                                                    </td>
                                                </tr>
                                            ) : orders.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" className="px-5 py-10 text-center text-gray-500">
                                                        You haven't placed any orders yet.
                                                    </td>
                                                </tr>
                                            ) : (
                                                orders.map((order, index) => (
                                                    <tr
                                                        key={order._id}
                                                        className="border-b border-gray-200 hover:bg-gray-50"
                                                    >
                                                        <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-[#222]">
                                                            #{index + 1}
                                                        </td>

                                                        <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-[#222]">
                                                            {formatOrderDate(order.createdAt)}
                                                        </td>

                                                        <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold capitalize">
                                                            <span className={getOrderStatusColor(order.orderStatus)}>
                                                                {order.orderStatus || "Pending"}
                                                            </span>
                                                        </td>

                                                        <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-[#222]">
                                                            Rs. {Number(order.totalAmount || 0).toLocaleString("en-IN")}
                                                            {" "}For {getOrderQuantity(order.orderItems)} Item(s)
                                                        </td>

                                                        <td className="px-5 py-4 text-center">
                                                            <button
                                                                onClick={() => router.push(`/order-details/${order._id}`)}
                                                                className="font-semibold text-[#c89b72] hover:text-[#222] transition duration-300"
                                                            >
                                                                View
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* ADDRESSES */}
                        {activeTab === "addresses" && (
                            <div>
                                <h2 className="font-serif font-bold text-[32px] text-[#222] mb-[25px]">
                                    Addresses
                                </h2>

                                <div className="border border-gray-200 p-[30px]">
                                    <h3 className="font-semibold text-[20px] text-[#222] mb-[15px]">
                                        Shipping Address
                                    </h3>

                                    <p className="text-gray-600 leading-7">
                                        <strong>Name:</strong> {user.name}
                                        <br />

                                        <strong>Email:</strong> {user.email}
                                        <br />

                                        <strong>Phone:</strong> {user.phone}
                                        <br />

                                        <strong>Address:</strong> {user.address}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* MY PROFILE */}
                        {activeTab === "profile" && (
                            <div>
                                <h2 className="font-serif font-bold text-[32px] text-[#222] mb-[25px]">
                                    My Profile
                                </h2>

                                <form
                                    onSubmit={handleProfileSubmit}
                                    className="max-w-[700px]"
                                >
                                    <div className="mb-[20px]">
                                        <label className="block font-semibold mb-[8px]">
                                            Name
                                        </label>

                                        <input
                                            type="text"
                                            name="name"
                                            value={profileData.name}
                                            onChange={handleProfileChange}
                                            required
                                            className="w-full h-[50px] border border-gray-200 px-[15px] outline-none focus:border-[#c89b72]"
                                        />
                                    </div>

                                    <div className="mb-[20px]">
                                        <label className="block font-semibold mb-[8px]">
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            value={profileData.email}
                                            onChange={handleProfileChange}
                                            required
                                            className="w-full h-[50px] border border-gray-200 px-[15px] outline-none focus:border-[#c89b72]"
                                        />
                                    </div>

                                    <div className="mb-[20px]">
                                        <label className="block font-semibold mb-[8px]">
                                            Phone
                                        </label>

                                        <input
                                            type="tel"
                                            name="phone"
                                            value={profileData.phone}
                                            onChange={handleProfileChange}
                                            required
                                            pattern="[0-9]{10}"
                                            title="Enter a valid 10-digit phone number"
                                            className="w-full h-[50px] border border-gray-200 px-[15px] outline-none focus:border-[#c89b72]"
                                        />
                                    </div>

                                    <div className="mb-[25px]">
                                        <label className="block font-semibold mb-[8px]">
                                            Address
                                        </label>

                                        <textarea
                                            name="address"
                                            value={profileData.address}
                                            onChange={handleProfileChange}
                                            required
                                            minLength={10}
                                            maxLength={200}
                                            rows="5"
                                            className="w-full border border-gray-200 px-[15px] py-[12px] outline-none resize-none focus:border-[#c89b72]"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-[160px] h-[50px] bg-[#222] text-white font-semibold hover:bg-[#c89b72] transition"
                                    >
                                        Save Changes
                                    </button>
                                </form>
                            </div>
                        )}

                        {/* CHANGE PASSWORD */}
                        {activeTab === "password" && (
                            <div>
                                <h2 className="font-serif font-bold text-[32px] text-[#222] mb-[25px]">
                                    Change Password
                                </h2>

                                <form
                                    onSubmit={handlePasswordSubmit}
                                    className="max-w-[700px]"
                                >
                                    <div className="mb-[20px]">
                                        <label className="block font-semibold mb-[8px]">
                                            Current Password
                                        </label>

                                        <input
                                            type="password"
                                            name="currentPassword"
                                            value={passwordData.currentPassword}
                                            onChange={handlePasswordChange}
                                            required
                                            className="w-full h-[50px] border border-gray-200 px-[15px] outline-none focus:border-[#c89b72]"
                                        />
                                    </div>

                                    <div className="mb-[20px]">
                                        <label className="block font-semibold mb-[8px]">
                                            New Password
                                        </label>

                                        <input
                                            type="password"
                                            name="newPassword"
                                            value={passwordData.newPassword}
                                            onChange={handlePasswordChange}
                                            required
                                            minLength={6}
                                            className="w-full h-[50px] border border-gray-200 px-[15px] outline-none focus:border-[#c89b72]"
                                        />
                                    </div>

                                    <div className="mb-[25px]">
                                        <label className="block font-semibold mb-[8px]">
                                            Confirm New Password
                                        </label>

                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={passwordData.confirmPassword}
                                            onChange={handlePasswordChange}
                                            required
                                            minLength={6}
                                            className="w-full h-[50px] border border-gray-200 px-[15px] outline-none focus:border-[#c89b72]"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-[190px] h-[50px] bg-[#222] text-white font-semibold hover:bg-[#c89b72] transition"
                                    >
                                        Change Password
                                    </button>
                                </form>
                            </div>
                        )}

                    </div>
                </div>
            </div>

        </section>
    );
}