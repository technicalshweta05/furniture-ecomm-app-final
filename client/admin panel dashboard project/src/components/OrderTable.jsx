
import { useEffect, useState } from "react";
import axios from "axios";

export default function OrderTable() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Search and filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");

  // Fetch all orders
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("adminToken");

      const response = await axios.get(
        `${import.meta.env.VITE_APIBASEPATH}order/get-all-orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.status) {
        setOrders(response.data.data || []);
      } else {
        setError(response.data.message || "Unable to fetch orders");
      }
    } catch (err) {
      console.error("Orders fetching error:", err);

      setError(
        err.response?.data?.message || "Unable to fetch orders"
      );
    } finally {
      setLoading(false);
    }
  };

  // Calculate total quantity
  const getQuantity = (items = []) => {
    return items.reduce(
      (total, item) => total + Number(item.quantity || 1),
      0
    );
  };

  // Get customer name
  const getCustomerName = (order) => {
    const address = order.shippingAddress || {};

    return (
      order.userId?.name ||
      address.name ||
      "Customer"
    );
  };

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const searchValue = search.trim().toLowerCase();

    const orderId = order._id?.toLowerCase() || "";
    const shortOrderId = order._id?.slice(-8).toLowerCase() || "";
    const customerName = getCustomerName(order).toLowerCase();

    const matchesSearch =
      orderId.includes(searchValue) ||
      shortOrderId.includes(searchValue) ||
      customerName.includes(searchValue);

    const matchesStatus =
      statusFilter === "all" ||
      order.orderStatus?.toLowerCase() === statusFilter;

    const matchesPayment =
      paymentFilter === "all" ||
      order.paymentMethod?.toLowerCase() === paymentFilter;

    return matchesSearch && matchesStatus && matchesPayment;
  });

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setPaymentFilter("all");
  };

  // Status colors
  const getStatusColor = (status) => {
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

  // Format date
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN");
  };

  // Product name
  const getProductName = (item) => {
    return (
      item.productName ||
      item.name ||
      item.title ||
      item.product?.name ||
      item.product?.title ||
      "Product"
    );
  };

  // Product price
  const getProductPrice = (item) => {
    return Number(item.price || item.product?.price || 0);
  };

  // Product image
  const getProductImage = (item) => {
    return (
      item.image ||
      item.productImage ||
      item.thumbnail ||
      item.product?.image ||
      item.product?.thumbnail ||
      null
    );
  };

  // Close modal
  const closeModal = () => {
    if (!updatingStatus) {
      setSelectedOrder(null);
    }
  };

  // Update order status
  const updateOrderStatus = async () => {
    if (!selectedOrder) return;

    try {
      setUpdatingStatus(true);

      const token = localStorage.getItem("adminToken");

      const response = await axios.put(
        `${import.meta.env.VITE_APIBASEPATH}order/update-order-status/${selectedOrder._id}`,
        {
          orderStatus: selectedOrder.orderStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.status) {
        const updatedOrder = response.data.data;

        // Update orders table
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === updatedOrder._id
              ? updatedOrder
              : order
          )
        );

        // Update modal data
        setSelectedOrder(updatedOrder);

        alert("Order status updated successfully!");
      }
    } catch (error) {
      console.error("Status update error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to update order status"
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <>
      {/* Orders Table */}
      <div className="bg-white border rounded-lg overflow-hidden">

        {/* Heading */}
        <div className="bg-slate-100 border-b px-6 py-5 flex justify-between items-center flex-wrap gap-3">

          <h2 className="text-4xl font-semibold">
            Order's List
          </h2>

          <button
            onClick={fetchOrders}
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Loading..." : "Refresh"}
          </button>

        </div>

        {/* Search and Filters */}
        <div className="p-5 border-b">

          <div className="flex flex-wrap gap-4 items-center">

            {/* Search */}
            <div className="flex-1 min-w-[220px]">
              <input
                type="text"
                placeholder="Search by Order ID or Customer Name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Order Status Filter */}
            <div className="min-w-[180px]">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="success">Success</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            {/* Payment Method Filter */}
            <div className="min-w-[160px]">
              <select
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Payments</option>
                <option value="cod">COD</option>
                <option value="online">Online</option>
              </select>
            </div>

            {/* Reset Button */}
            <button
              onClick={resetFilters}
              className="bg-gray-700 text-white px-5 py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Reset
            </button>

          </div>

          {/* Results Count */}
          <div className="mt-4 text-gray-600 text-sm">
            Showing {filteredOrders.length} of {orders.length} orders
          </div>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="border-b">

                <th className="p-5 text-left">
                  S. NO.
                </th>

                <th className="text-left font-bold">
                  ORDER ID
                </th>

                <th className="text-left font-bold">
                  NAME
                </th>

                <th className="text-left font-bold">
                  QUANTITY
                </th>

                <th className="text-left font-bold">
                  PRICE
                </th>

                <th className="text-left font-bold">
                  DATE
                </th>

                <th className="text-left font-bold">
                  STATUS
                </th>

                <th className="text-left font-bold">
                  PAYMENT
                </th>

                <th className="text-left font-bold">
                  VIEW
                </th>

              </tr>
            </thead>

            <tbody>

              {loading ? (

                <tr>
                  <td colSpan="9" className="text-center py-10">
                    Loading orders...
                  </td>
                </tr>

              ) : error ? (

                <tr>
                  <td
                    colSpan="9"
                    className="text-center py-10 text-red-500"
                  >
                    {error}
                  </td>
                </tr>

              ) : orders.length === 0 ? (

                <tr>
                  <td colSpan="9" className="text-center py-10">
                    No orders found.
                  </td>
                </tr>

              ) : filteredOrders.length === 0 ? (

                <tr>
                  <td
                    colSpan="9"
                    className="text-center py-10 text-gray-500"
                  >
                    No matching orders found.
                  </td>
                </tr>

              ) : (

                filteredOrders.map((item, index) => (

                  <tr
                    key={item._id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-6 text-lg">
                      {index + 1}
                    </td>

                    <td className="text-lg">
                      {item._id?.slice(-8).toUpperCase()}
                    </td>

                    <td className="text-lg">
                      {getCustomerName(item)}
                    </td>

                    <td className="text-lg">
                      {getQuantity(item.orderItems)}
                    </td>

                    <td className="text-lg">
                      ₹ {Number(item.totalAmount || 0).toLocaleString("en-IN")}
                    </td>

                    <td className="text-lg">
                      {formatDate(item.createdAt)}
                    </td>

                    <td>
                      <span
                        className={`font-medium capitalize ${getStatusColor(item.orderStatus)}`}
                      >
                        {item.orderStatus || "Pending"}
                      </span>
                    </td>

                    <td className="text-lg capitalize">
                      {item.paymentMethod || "-"}

                      <div className="text-sm text-gray-500">
                        {item.paymentStatus || "Pending"}
                      </div>
                    </td>

                    <td className="py-5">
                      <button
                        onClick={() => setSelectedOrder(item)}
                        className="border border-gray-300 rounded-full px-6 py-2 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition"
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

      {/* Order Details Modal */}
      {selectedOrder && (

        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >

          <div
            className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="bg-slate-100 border-b px-6 py-5 flex justify-between items-center sticky top-0 z-10">

              <div>
                <h2 className="text-2xl font-semibold">
                  Order Details
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Order ID: {selectedOrder._id}
                </p>
              </div>

              <button
                onClick={closeModal}
                disabled={updatingStatus}
                className="text-3xl text-gray-500 hover:text-red-500"
              >
                &times;
              </button>

            </div>

            <div className="p-6 space-y-6">

              {/* Customer and Order Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Customer */}
                <div className="border rounded-lg p-5">

                  <h3 className="text-lg font-semibold mb-4">
                    Customer Information
                  </h3>

                  <p className="mb-2">
                    <strong>Name:</strong> {getCustomerName(selectedOrder)}
                  </p>

                  <p className="mb-2 break-all">
                    <strong>Email:</strong>{" "}
                    {selectedOrder.userId?.email ||
                      selectedOrder.shippingAddress?.email || "-"}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {selectedOrder.userId?.phone ||
                      selectedOrder.shippingAddress?.phone || "-"}
                  </p>

                </div>

                {/* Order Information */}
                <div className="border rounded-lg p-5">

                  <h3 className="text-lg font-semibold mb-4">
                    Order Information
                  </h3>

                  <p className="mb-2">
                    <strong>Order Date:</strong>{" "}
                    {formatDate(selectedOrder.createdAt)}
                  </p>

                  <p className="mb-2">
                    <strong>Payment Method:</strong>{" "}
                    <span className="capitalize">
                      {selectedOrder.paymentMethod || "-"}
                    </span>
                  </p>

                  <p className="mb-2">
                    <strong>Payment Status:</strong>{" "}
                    <span className="capitalize">
                      {selectedOrder.paymentStatus || "Pending"}
                    </span>
                  </p>

                  {/* Editable Order Status */}
                  <div className="mt-4">

                    <label className="block font-semibold mb-2">
                      Order Status:
                    </label>

                    <select
                      value={selectedOrder.orderStatus || "pending"}
                      onChange={(e) =>
                        setSelectedOrder({
                          ...selectedOrder,
                          orderStatus: e.target.value,
                        })
                      }
                      disabled={updatingStatus}
                      className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500 capitalize"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="success">Success</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="failed">Failed</option>
                    </select>

                    <button
                      onClick={updateOrderStatus}
                      disabled={updatingStatus}
                      className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg disabled:opacity-60"
                    >
                      {updatingStatus ? "Updating..." : "Update Status"}
                    </button>

                  </div>

                </div>

              </div>

              {/* Shipping Address */}
              <div className="border rounded-lg p-5">

                <h3 className="text-lg font-semibold mb-3">
                  Shipping Address
                </h3>

                <p>
                  {[
                    selectedOrder.shippingAddress?.address,
                    selectedOrder.shippingAddress?.city,
                    selectedOrder.shippingAddress?.state,
                    selectedOrder.shippingAddress?.zipCode,
                  ]
                    .filter(Boolean)
                    .join(", ") || "Address not available"}
                </p>

              </div>

              {/* Ordered Products */}
              <div className="border rounded-lg overflow-hidden">

                <div className="bg-slate-100 px-5 py-4">
                  <h3 className="text-lg font-semibold">
                    Ordered Products
                  </h3>
                </div>

                <div className="overflow-x-auto">

                  <table className="w-full">

                    <thead>
                      <tr className="border-b text-left">

                        <th className="p-4">PRODUCT</th>
                        <th className="p-4">PRICE</th>
                        <th className="p-4">QUANTITY</th>
                        <th className="p-4">TOTAL</th>

                      </tr>
                    </thead>

                    <tbody>

                      {(selectedOrder.orderItems || []).map((product, index) => {

                        const price = getProductPrice(product);
                        const quantity = Number(product.quantity || 1);
                        const image = getProductImage(product);

                        return (

                          <tr
                            key={product._id || index}
                            className="border-b"
                          >

                            <td className="p-4">

                              <div className="flex items-center gap-3 min-w-48">

                                {image && (
                                  <img
                                    src={image}
                                    alt={getProductName(product)}
                                    className="w-14 h-14 object-cover rounded border"
                                  />
                                )}

                                <span className="font-medium">
                                  {getProductName(product)}
                                </span>

                              </div>

                            </td>

                            <td className="p-4">
                              ₹ {price.toLocaleString("en-IN")}
                            </td>

                            <td className="p-4">
                              {quantity}
                            </td>

                            <td className="p-4 font-medium">
                              ₹ {(price * quantity).toLocaleString("en-IN")}
                            </td>

                          </tr>

                        );

                      })}

                      {(!selectedOrder.orderItems ||
                        selectedOrder.orderItems.length === 0) && (

                        <tr>
                          <td colSpan="4" className="text-center p-5">
                            No product details available.
                          </td>
                        </tr>

                      )}

                    </tbody>

                  </table>

                </div>

              </div>

              {/* Total */}
              <div className="flex justify-end">

                <div className="bg-slate-100 rounded-lg p-5 w-full md:w-72">

                  <p className="text-gray-600 mb-2">
                    Total Quantity:{" "}
                    <strong>
                      {getQuantity(selectedOrder.orderItems)}
                    </strong>
                  </p>

                  <div className="border-t pt-3 flex justify-between text-xl font-bold">

                    <span>Grand Total:</span>

                    <span>
                      ₹ {Number(selectedOrder.totalAmount || 0).toLocaleString("en-IN")}
                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="border-t px-6 py-4 flex justify-end">

              <button
                onClick={closeModal}
                disabled={updatingStatus}
                className="bg-gray-700 text-white px-7 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-60"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </>
  );
}
