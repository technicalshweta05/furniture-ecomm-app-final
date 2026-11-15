"use client";

import Image from "next/image";
import Link from "next/link";
import { FaTrash } from "react-icons/fa";
import { useCart } from "@/context/CartContext";

export default function CartTable() {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    cartTotal,
  } = useCart();

  return (
    <div>

      {/* Cart Table */}

      <div className="border border-[#e5e5e5]">

        {/* Table Header */}

        <div className="grid grid-cols-[145px_270px_1fr_190px_270px_180px] bg-[#f3f3f3] border-b-2 border-[#c89b72]">

          <div className="text-center py-[14px] font-serif font-bold text-[16px]">
            Delete
          </div>

          <div className="text-center py-[14px] font-serif font-bold text-[16px]">
            Image
          </div>

          <div className="text-center py-[14px] font-serif font-bold text-[16px]">
            Product
          </div>

          <div className="text-center py-[14px] font-serif font-bold text-[16px]">
            Price
          </div>

          <div className="text-center py-[14px] font-serif font-bold text-[16px]">
            Quantity
          </div>

          <div className="text-center py-[14px] font-serif font-bold text-[16px]">
            Total
          </div>

        </div>


        {/* Products */}

        {cartItems.map((item) => (

          <div
            key={item.id}
            className="grid grid-cols-[145px_270px_1fr_190px_270px_180px] min-h-[170px] border-b border-[#e5e5e5]"
          >

            {/* Delete */}

            <div className="flex items-center justify-center">

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-[#c89b72] hover:text-[#222] transition duration-300"
              >
                <FaTrash />
              </button>

            </div>


            {/* Image */}

            <div className="flex items-center justify-center">

              <div className="relative w-[240px] h-[150px]">

                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />

              </div>

            </div>


            {/* Product */}

            <div className="flex items-center px-[25px]">

              <Link
                href="#"
                className="text-[15px] text-[#222] hover:text-[#c89b72] transition duration-300"
              >
                {item.name}
              </Link>

            </div>


            {/* Price */}

            <div className="flex items-center justify-center">

              <span className="font-bold text-[16px]">
                Rs. {Number(item.price).toLocaleString("en-IN")}
              </span>

            </div>


            {/* Quantity */}

            <div className="flex items-center justify-center gap-[10px]">

              <span className="font-serif font-bold text-[16px]">
                Quantity
              </span>

              <div className="flex items-center border border-[#e5e5e5]">

                <button
                  onClick={() => decreaseQty(item.id)}
                  className="w-[30px] h-[40px] text-[18px] hover:bg-[#f5f5f5]"
                >
                  -
                </button>

                <span className="w-[45px] h-[40px] flex items-center justify-center border-x border-[#e5e5e5]">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="w-[30px] h-[40px] text-[18px] hover:bg-[#f5f5f5]"
                >
                  +
                </button>

              </div>

            </div>


            {/* Total */}

            <div className="flex items-center justify-center">

              <span className="font-bold text-[16px]">
                Rs.{" "}
                {(Number(item.price) * item.quantity).toLocaleString(
                  "en-IN"
                )}
              </span>

            </div>

          </div>

        ))}


        {/* Update Cart */}

        <div className="flex justify-end p-[12px]">

          <button
            className="
              bg-[#222]
              text-white
              px-[18px]
              py-[12px]
              text-[12px]
              font-bold
              hover:bg-[#c89b72]
              transition
              duration-300
            "
          >
            UPDATE CART
          </button>

        </div>

      </div>


      {/* Bottom Section */}

      <div className="grid grid-cols-2 gap-[25px] mt-[70px]">


        {/* Coupon */}

        <div className="border border-[#e5e5e5]">

          <div className="bg-[#222] text-white px-[15px] py-[14px]">

            <h3 className="font-serif font-bold text-[16px]">
              COUPON
            </h3>

          </div>

          <div className="p-[20px]">

            <p className="text-[14px] text-[#555] mb-[25px]">
              Enter your coupon code if you have one.
            </p>

            <div className="flex items-center gap-[25px]">

              <input
                type="text"
                placeholder="Coupon code"
                className="
                  w-[215px]
                  h-[44px]
                  border
                  border-[#e5e5e5]
                  px-[20px]
                  text-[14px]
                  outline-none
                "
              />

              <button
                className="
                  h-[44px]
                  px-[18px]
                  bg-[#222]
                  text-white
                  text-[12px]
                  font-bold
                  hover:bg-[#c89b72]
                  transition
                  duration-300
                "
              >
                APPLY COUPON
              </button>

            </div>

          </div>

        </div>


        {/* Cart Totals */}

        <div className="border border-[#e5e5e5]">

          <div className="bg-[#222] text-white px-[15px] py-[14px]">

            <h3 className="font-serif font-bold text-[16px]">
              CART TOTALS
            </h3>

          </div>

          <div className="p-[20px]">

            <div className="flex justify-between mb-[25px]">

              <span className="font-bold text-[15px]">
                Subtotal
              </span>

              <span className="font-bold text-[16px]">
                Rs. {cartTotal.toLocaleString("en-IN")}
              </span>

            </div>


            <div className="flex justify-between mb-[25px]">

              <span className="font-bold text-[15px]">
                Discount (-)
              </span>

              <span className="font-bold text-[16px]">
                Rs. 0
              </span>

            </div>


            <div className="flex justify-between mb-[25px]">

              <span className="font-bold text-[15px]">
                Total
              </span>

              <span className="font-bold text-[18px]">
                Rs. {cartTotal.toLocaleString("en-IN")}
              </span>

            </div>


            {/* Checkout */}

            <div className="flex justify-end">

              <Link
                href="/checkout"
                className="
                  inline-flex
                  items-center
                  justify-center
                  bg-[#c89b72]
                  text-white
                  px-[18px]
                  py-[10px]
                  text-[15px]
                  font-bold
                  hover:bg-[#222]
                  transition
                  duration-300
                "
              >
                Proceed To Checkout
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}