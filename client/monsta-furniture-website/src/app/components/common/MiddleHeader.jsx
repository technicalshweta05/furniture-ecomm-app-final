"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaChevronDown,
} from "react-icons/fa";

import logo from "@/assets/images/logo.png";

import MobileMenu from "./MobileMenu";
import CartDrawer from "./CartDrawer";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function MiddleHeader() {
  const [cartOpen, setCartOpen] = useState(false);

  const { cartTotal, cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <>
      <div className="border-b sticky top-0 z-[999] bg-white">
        <div className="max-w-7xl mx-auto px-4 py-5">

          <div className="flex items-center justify-between">

            {/* Left Side */}

            <div className="flex items-center gap-4">

              {/* Mobile Menu */}

              <div className="lg:hidden">
                <MobileMenu />
              </div>

              {/* Logo */}

              <Link href="/">
                <Image
                  src={logo}
                  alt="Monsta Furniture"
                  width={190}
                  priority
                  className="w-auto h-auto"
                />
              </Link>

            </div>

            {/* Search */}

            <div className="hidden lg:flex">

              <div className="flex border border-gray-300">

                <input
                  type="text"
                  placeholder="Search product..."
                  className="
                  w-[380px]
                  px-5
                  py-3
                  outline-none
                  "
                />

                <button
                  className="
                  px-5
                  hover:text-[#c89b72]
                  transition
                  "
                >
                  <FaSearch />
                </button>

              </div>

            </div>

            {/* Right Side */}

            <div className="flex items-center gap-3">

              {/* Wishlist */}

              <button
                className="
    hidden
    sm:flex
    items-center
    justify-center
    w-12
    h-12
    border
    relative
    hover:border-[#c89b72]
    hover:text-[#c89b72]
    transition
  "
              >
                <FaHeart />

                {wishlistCount > 0 && (
                  <span
                    className="
        absolute
        -top-2
        -right-2
        w-5
        h-5
        rounded-full
        bg-[#c89b72]
        text-white
        text-[10px]
        flex
        items-center
        justify-center
      "
                  >
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart */}

              <button
                onClick={() => setCartOpen(true)}
                className="
                flex
                items-center
                border
                hover:border-[#c89b72]
                transition
                cursor-pointer
                "
              >
                {/* Cart Icon */}

                <div
                  className="
                  relative
                  px-4
                  sm:px-5
                  "
                >
                  <FaShoppingCart />

                  {cartCount > 0 && (
                    <span
                      className="
                      absolute
                      -top-2
                      -right-1
                      w-5
                      h-5
                      rounded-full
                      bg-[#c89b72]
                      text-white
                      text-[10px]
                      flex
                      items-center
                      justify-center
                      "
                    >
                      {cartCount}
                    </span>
                  )}
                </div>

                {/* Price */}

                <div
                  className="
                  flex
                  items-center
                  gap-2
                  border-l
                  px-4
                  sm:px-5
                  py-3
                  "
                >
                  <span className="font-medium whitespace-nowrap">
                    Rs. {cartTotal.toFixed(2)}
                  </span>

                  <FaChevronDown className="text-xs" />
                </div>

              </button>

            </div>

          </div>

        </div>
      </div>

      {/* Cart Drawer */}

      <CartDrawer
        open={cartOpen}
        setOpen={setCartOpen}
      />
    </>
  );
}