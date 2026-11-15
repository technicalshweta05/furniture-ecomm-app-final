"use client";

import { FaHeart } from "react-icons/fa";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const products = [
  {
    id: 1,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg",
    category: "Side and End Tables",
    name: "Hrithvik Stool",
    oldPrice: 7000,
    price: 6000,
  },

  {
    id: 2,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg",
    category: "Nest Of Tables",
    name: "Caroline Study Tables",
    oldPrice: 3000,
    price: 2500,
  },

  {
    id: 3,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828302132Godfrey%20Coffee%20Table%20Set__.jpg",
    category: "Coffee Table Sets",
    name: "Godfrey Coffee Table Set",
    oldPrice: 3000,
    price: 2200,
  },

  {
    id: 4,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829892944Evan%20Coffee%20Table__.jpg",
    category: "Coffee Tables",
    name: "Evan Coffee Table",
    oldPrice: 2600,
    price: 2300,
  },

  {
    id: 5,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253179270591620747711033Hardwell%20Temple%20Prayer%20Unit__.jpg",
    category: "Prayer Units",
    name: "Hardwell Temple Prayer Unit",
    oldPrice: 10000,
    price: 9400,
  },

  {
    id: 6,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1608312103476Dorian%20Shoe%20Rack_.jpg",
    category: "Display Unit",
    name: "Dorian Shoe Rack",
    oldPrice: 3500,
    price: 2800,
  },

  {
    id: 7,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620666061907Gloria%20Shoe%20Racks_.jpg",
    category: "Shoe Racks",
    name: "Gloria Shoe Racks",
    oldPrice: 3400,
    price: 2900,
  },

  {
    id: 8,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1621171973378Isaac%20Chest%20of%20Drawer_.jpg",
    category: "Chest Of Drawers",
    name: "Isaac Chest Of Drawer",
    oldPrice: 32000,
    price: 25000,
  },

  {
    id: 9,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg",
    category: "Cabinets and Sideboard",
    name: "Louise Cabinet",
    oldPrice: 28000,
    price: 23000,
  },

  {
    id: 10,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620077669499Erica%20Bookshelfs_brown.jpg",
    category: "Bookshelves",
    name: "Erica Bookshelfs",
    oldPrice: 38000,
    price: 30000,
  },

  {
    id: 11,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1619988418966Leo%20TV%20Cabinets.jpg",
    category: "Tv Units",
    name: "Lco TV Cabinets",
    oldPrice: 26000,
    price: 21000,
  },

  {
    id: 12,
    image:
      "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617989633213Winona%20Mirror__.jpg",
    category: "Wooden Mirrors",
    name: "Winona Mirror",
    oldPrice: 2000,
    price: 1500,
  },
];

export default function TrendingProducts() {
  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px]">

      {products.map((product) => {

        const wished = isInWishlist(product.id);

        return (

          <div
            key={product.id}
            className="
              bg-white
              shadow-[0_3px_15px_rgba(0,0,0,0.12)]
              overflow-hidden
            "
          >

            {/* Image */}

            <div className="relative h-[145px] overflow-hidden">

              <img
                src={product.image}
                alt={product.name}
                className="
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-500
                  hover:scale-105
                "
              />

            </div>


            {/* Content */}

            <div className="text-center">

              <p className="text-[11px] text-gray-500 mt-[10px]">
                {product.category}
              </p>


              <h3 className="text-[14px] font-bold font-serif leading-snug mt-[10px]">
                {product.name}
              </h3>


              {/* Prices */}

              <div className="border-t border-gray-100 mt-[15px] pt-[15px]">

                <span className="text-[12px] text-gray-500 line-through mr-[8px]">
                  Rs. {product.oldPrice.toLocaleString("en-IN")}
                </span>

                <span className="text-[14px] font-semibold text-[#c89b72]">
                  Rs. {product.price.toLocaleString("en-IN")}
                </span>

              </div>


              {/* Buttons */}

              <div className="flex justify-center items-center gap-[5px] mt-[15px] mb-[15px]">

                {/* Wishlist */}

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`
                    w-[35px]
                    h-[35px]
                    flex
                    items-center
                    justify-center
                    transition
                    duration-300

                    ${
                      wished
                        ? "bg-[#c89b72] text-white"
                        : "bg-[#f3f3f3] text-[#222] hover:bg-[#c89b72] hover:text-white"
                    }
                  `}
                >
                  <FaHeart className="text-[15px]" />
                </button>


                {/* Add To Cart */}

                <button
                  onClick={() => addToCart(product)}
                  className="
                    h-[35px]
                    px-[15px]
                    bg-[#f3f3f3]
                    text-[11px]
                    text-gray-600
                    hover:bg-[#c89b72]
                    hover:text-white
                    transition
                    duration-300
                  "
                >
                  Add To Cart
                </button>

              </div>

            </div>

          </div>

        );
      })}

    </div>
  );
}