"use client";

import { useState } from "react";
import Image from "next/image";

import { useCart } from "@/context/CartContext";

export default function ProductDetails() {

  const productImages = [
    "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg",

    "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg",

    "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg",

    "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg",
  ];


  const [selectedImage, setSelectedImage] = useState(productImages[0]);


  /* Cart */

  const { addToCart } = useCart();


  /* Louise Cabinet Product */

  const product = {
    id: 9,
    name: "Louise Cabinet",
    category: "Cabinets and Sideboard",
    image: productImages[0],
    oldPrice: 28000,
    price: 23000,
  };


  /* Add Product */

  const handleAddToCart = () => {
    addToCart(product);
  };


  return (
    <section className="bg-white">

      <div className="max-w-7xl mx-auto px-4">


        {/* Breadcrumb / Page Heading */}

        <div className="text-center py-[50px] border-b border-gray-200">

          <h1 className="font-serif font-bold text-[42px] leading-snug text-[#222]">
            Louise Cabinet
          </h1>


          <div className="flex justify-center items-center gap-3 mt-2 text-[15px]">

            <span className="text-[#222]">
              Home
            </span>

            <span className="text-[#c89b72]">
              &gt;
            </span>

            <span className="text-[#222]">
              Cabinets And Sideboard
            </span>

            <span className="text-[#c89b72]">
              &gt;
            </span>

            <span className="text-[#c89b72]">
              Louise Cabinet
            </span>

          </div>

        </div>


        {/* Product Main Section */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[26px] pt-[42px]">


          {/* LEFT - Product Images */}

          <div>


            {/* Main Image */}

            <div className="relative w-full h-[360px] border border-gray-200 overflow-hidden">

              <Image
                src={selectedImage}
                alt="Louise Cabinet"
                fill
                className="object-cover"
                priority
              />

            </div>


            {/* Thumbnails */}

            <div className="flex justify-center gap-[16px] mt-[22px]">

              {productImages.map((image, index) => (

                <button
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`
                    relative
                    w-[125px]
                    h-[80px]
                    border
                    overflow-hidden
                    transition

                    ${
                      selectedImage === image
                        ? "border-[#c89b72]"
                        : "border-gray-200"
                    }
                  `}
                >

                  <Image
                    src={image}
                    alt={`Louise Cabinet ${index + 1}`}
                    fill
                    className="object-cover"
                  />

                </button>

              ))}

            </div>

          </div>


          {/* RIGHT - Product Information */}

          <div>

            <h2 className="font-serif font-bold text-[28px] leading-snug text-[#222]">
              Louise Cabinet
            </h2>


            {/* Price */}

            <div className="flex items-center gap-[15px] mt-[16px]">

              <span className="text-[17px] text-gray-500 line-through">
                Rs. 28,000
              </span>

              <span className="text-[21px] font-semibold text-[#c89b72]">
                Rs. 23,000
              </span>

            </div>


            {/* Short Description */}

            <div className="border-b border-gray-200 pb-[28px] mt-[38px]">

              <p className="text-[15px] text-gray-700 leading-7">
                The Louise cabinet is the perfect cabinet for all your
                storage needs.
              </p>

            </div>


            {/* Add To Cart */}

            <button
              onClick={handleAddToCart}
              className="
                mt-[38px]
                w-[292px]
                h-[46px]
                bg-[#c89b72]
                text-white
                text-[16px]
                font-semibold
                transition-all
                duration-300
                hover:bg-[#222]
              "
            >
              Add To Cart
            </button>


            {/* Product Details */}

            <div className="mt-[25px] space-y-[17px] text-[15px] text-[#222]">

              <p>
                <span className="font-medium">
                  Code:
                </span>{" "}
                jod00098
              </p>


              <p>
                <span className="font-medium">
                  Dimension:
                </span>{" "}
                72L * 32H * 30W
              </p>


              <p>
                <span className="font-medium">
                  Color:
                </span>{" "}
                Burnt Amber
              </p>


              <p>
                <span className="font-medium">
                  Material:
                </span>
              </p>

            </div>

          </div>

        </div>


        {/* Description */}

        <div className="mt-[70px] pb-[50px]">

          <div className="border-b border-gray-200">

            <h2 className="font-serif font-bold text-[25px] leading-snug text-[#c89b72] pb-[15px]">
              Description
            </h2>

          </div>


          <p className="text-[15px] text-gray-700 leading-7 mt-[42px]">

            The Louise cabinet is the perfect cabinet for all your storage
            needs, the aesthetics designed in a minimalistic style that can
            suit all types of decor. The use of Sheesham in the make of the
            cabinet ensures sturdiness and long life.

          </p>

        </div>

      </div>

    </section>
  );
}