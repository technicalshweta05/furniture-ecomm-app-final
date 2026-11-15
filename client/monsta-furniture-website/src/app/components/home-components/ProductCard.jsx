"use client";

import Image from "next/image";
import Link from "next/link";
import { FaHeart } from "react-icons/fa";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  const wished = isInWishlist(product.id);

  return (
    <div
      className="
        group
        bg-white
        border
        overflow-hidden
        transition-all
        duration-300
        hover:shadow-xl
      "
    >

      {/* Clickable Product Area */}

      <Link
        href="/products/louise-cabinet"
        className="block"
      >

        {/* Image */}

        <div className="relative overflow-hidden">

          <Image
            src={product.image}
            alt={product.name}
            width={500}
            height={500}
            unoptimized
            className="
              w-full
              h-[300px]
              object-cover
              transition-transform
              duration-700
              group-hover:scale-110
            "
          />


          {/* Overlay */}

          <div
            className="
              absolute
              inset-0
              bg-black/20
              opacity-0
              group-hover:opacity-100
              transition
              duration-300
              flex
              items-center
              justify-center
            "
          >

            <span
              className="
                text-white
                text-lg
                font-semibold
                tracking-wide
              "
            >
              Quick View
            </span>

          </div>

        </div>


        {/* Content */}

        <div className="text-center px-5 py-6">

          <p className="text-gray-500 text-sm">
            {product.category}
          </p>


          <h3
            className="
              mt-2
              text-xl
              font-semibold
              min-h-[60px]
            "
          >
            {product.name}
          </h3>


          {/* Prices */}

          <div
            className="
              mt-3
              flex
              justify-center
              items-center
              gap-3
            "
          >

            <span className="text-gray-400 line-through">
              Rs. {product.oldPrice.toLocaleString("en-IN")}
            </span>


            <span
              className="
                text-[#c89b72]
                text-xl
                font-bold
              "
            >
              Rs. {product.price.toLocaleString("en-IN")}
            </span>

          </div>

        </div>

      </Link>


      {/* Buttons */}

      <div className="flex justify-center mt-6 pb-6">

        {/* Wishlist */}

        <button
          onClick={() => toggleWishlist(product)}
          className={`
            w-12
            h-12
            border
            flex
            items-center
            justify-center
            transition-all
            duration-300

            ${
              wished
                ? "bg-[#c89b72] text-white border-[#c89b72]"
                : "hover:bg-[#c89b72] hover:text-white hover:border-[#c89b72]"
            }
          `}
        >
          <FaHeart />
        </button>


        {/* Cart */}

        <button
          onClick={() => addToCart(product)}
          className="
            px-8
            h-12
            border
            border-l-0
            font-medium
            transition-all
            duration-300
            hover:bg-[#c89b72]
            hover:text-white
            hover:border-[#c89b72]
          "
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}