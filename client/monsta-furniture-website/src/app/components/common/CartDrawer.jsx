"use client";

import Link from "next/link";
import Image from "next/image";
import { FaTimes, FaTrash, FaMinus, FaPlus } from "react-icons/fa";

import { useCart } from "@/context/CartContext";

export default function CartDrawer({ open, setOpen }) {
  const {
    cartItems,
    cartTotal,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  return (
    <>
      {/* Overlay */}

      <div
        onClick={() => setOpen(false)}
        className={`
          fixed
          inset-0
          bg-black/40
          z-[999]
          transition-all
          duration-300
          ${
            open
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />


      {/* Drawer */}

      <div
        className={`
          fixed
          top-0
          right-0
          h-screen
          w-[420px]
          max-w-[90%]
          bg-white
          z-[1000]
          shadow-2xl
          transition-transform
          duration-300
          flex
          flex-col
          ${
            open
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >

        {/* Header */}

        <div className="flex items-center justify-between px-[20px] py-[18px] border-b">

          <h2 className="font-serif font-bold text-[22px]">
            Shopping Cart
          </h2>

          <button
            onClick={() => setOpen(false)}
            className="text-[18px] hover:text-[#c89b72] transition"
          >
            <FaTimes />
          </button>

        </div>


        {/* CART CONTENT */}

        {cartItems.length === 0 ? (

          /* EMPTY CART */

          <div className="flex-1 flex flex-col items-center justify-center px-[25px]">

            <p className="text-[15px] text-[#555] mb-[20px]">
              Your shopping cart is empty!
            </p>

            <Link
              href="/trending-collection"
              onClick={() => setOpen(false)}
              className="
                bg-[#c89b72]
                text-white
                px-[25px]
                py-[12px]
                text-[14px]
                font-semibold
                hover:bg-[#222]
                transition
                duration-300
              "
            >
              Continue Shopping
            </Link>

          </div>

        ) : (

          /* PRODUCTS */

          <>

            <div className="flex-1 overflow-y-auto px-[20px] py-[20px]">

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="
                    flex
                    gap-[15px]
                    pb-[20px]
                    mb-[20px]
                    border-b
                    border-[#eeeeee]
                  "
                >

                  {/* Product Image */}

                  <div className="relative w-[90px] h-[90px] shrink-0">

                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />

                  </div>


                  {/* Product Details */}

                  <div className="flex-1">

                    <div className="flex justify-between gap-[10px]">

                      <h3 className="font-serif font-semibold text-[15px] leading-snug">
                        {item.name}
                      </h3>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="
                          text-[#999]
                          hover:text-[#c89b72]
                          transition
                        "
                      >
                        <FaTrash className="text-[12px]" />
                      </button>

                    </div>


                    {/* Price */}

                    <p className="text-[#c89b72] font-semibold text-[15px] mt-[7px]">
                      Rs.{" "}
                      {Number(item.price).toLocaleString("en-IN")}
                    </p>


                    {/* Quantity */}

                    <div className="flex items-center mt-[12px]">

                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="
                          w-[28px]
                          h-[28px]
                          border
                          border-[#dddddd]
                          flex
                          items-center
                          justify-center
                          hover:bg-[#f5f5f5]
                        "
                      >
                        <FaMinus className="text-[9px]" />
                      </button>


                      <span
                        className="
                          w-[35px]
                          h-[28px]
                          border-y
                          border-[#dddddd]
                          flex
                          items-center
                          justify-center
                          text-[13px]
                        "
                      >
                        {item.quantity}
                      </span>


                      <button
                        onClick={() => increaseQty(item.id)}
                        className="
                          w-[28px]
                          h-[28px]
                          border
                          border-[#dddddd]
                          flex
                          items-center
                          justify-center
                          hover:bg-[#f5f5f5]
                        "
                      >
                        <FaPlus className="text-[9px]" />
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>


            {/* Bottom */}

            <div className="border-t px-[20px] py-[20px]">

              {/* Total */}

              <div className="flex justify-between mb-[20px]">

                <span className="font-serif font-bold text-[17px]">
                  Total
                </span>

                <span className="font-serif font-bold text-[18px] text-[#c89b72]">
                  Rs. {cartTotal.toLocaleString("en-IN")}
                </span>

              </div>


              {/* Buttons */}

              <div className="grid grid-cols-2 gap-[10px]">

                <Link
                  href="/cart"
                  onClick={() => setOpen(false)}
                  className="
                    flex
                    items-center
                    justify-center
                    h-[45px]
                    border
                    border-[#222]
                    text-[#222]
                    text-[13px]
                    font-semibold
                    hover:bg-[#222]
                    hover:text-white
                    transition
                    duration-300
                  "
                >
                  VIEW CART
                </Link>


                <Link
                  href="/checkout"
                  onClick={() => setOpen(false)}
                  className="
                    flex
                    items-center
                    justify-center
                    h-[45px]
                    bg-[#c89b72]
                    text-white
                    text-[13px]
                    font-semibold
                    hover:bg-[#222]
                    transition
                    duration-300
                  "
                >
                  CHECKOUT
                </Link>

              </div>

            </div>

          </>

        )}

      </div>
    </>
  );
}