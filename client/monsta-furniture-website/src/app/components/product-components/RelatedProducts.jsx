"use client";

import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import ProductCard from "../home-components/ProductCard";

export default function RelatedProducts() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const relatedProducts = [
    {
      id: 1,
      name: "Dorian Shoe Rack",
      category: "Display Unit",
      oldPrice: 3500,
      price: 2800,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1608312103476Dorian%20Shoe%20Rack_.jpg",
    },

    {
      id: 2,
      name: "Gloria Shoe Racks",
      category: "Shoe Racks",
      oldPrice: 3400,
      price: 2900,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620666061907Gloria%20Shoe%20Racks_.jpg",
    },

    {
      id: 3,
      name: "Isaac Chest Of Drawer",
      category: "Chest Of Drawers",
      oldPrice: 32000,
      price: 25000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1621171973378Isaac%20Chest%20of%20Drawer_.jpg",
    },

    {
      id: 4,
      name: "Louise Cabinet",
      category: "Cabinets and Sideboard",
      oldPrice: 28000,
      price: 23000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg",
    },

    {
      id: 5,
      name: "Erica Bookshelfs",
      category: "Bookshelves",
      oldPrice: 38000,
      price: 30000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620077669499Erica%20Bookshelfs_brown.jpg",
    },

    {
      id: 6,
      name: "Dorian Shoe Rack",
      category: "Display Unit",
      oldPrice: 3500,
      price: 2800,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1608312103476Dorian%20Shoe%20Rack_.jpg",
    },

    {
      id: 7,
      name: "Gloria Shoe Racks",
      category: "Shoe Racks",
      oldPrice: 3400,
      price: 2900,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620666061907Gloria%20Shoe%20Racks_.jpg",
    },

    {
      id: 8,
      name: "Isaac Chest Of Drawer",
      category: "Chest Of Drawers",
      oldPrice: 32000,
      price: 25000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1621171973378Isaac%20Chest%20of%20Drawer_.jpg",
    },

    {
      id: 9,
      name: "Louise Cabinet",
      category: "Cabinets and Sideboard",
      oldPrice: 28000,
      price: 23000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg",
    },

    {
      id: 10,
      name: "Erica Bookshelfs",
      category: "Bookshelves",
      oldPrice: 38000,
      price: 30000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620077669499Erica%20Bookshelfs_brown.jpg",
    },
  ];

  return (
    <section className="py-[70px] bg-white">

      <div className="max-w-[1400px] mx-auto px-[20px]">

        {/* ================= HEADING ================= */}

        <div className="flex items-center gap-[20px] mb-[30px]">

          <h2
            className="
              font-serif
              font-bold
              text-[32px]
              leading-snug
              whitespace-nowrap
              text-[#222]
            "
          >
            Related Products
          </h2>

          {/* Horizontal Line */}

          <div className="h-px bg-gray-300 flex-1"></div>

          {/* ================= ARROWS ================= */}

          <div className="flex items-center gap-[14px]">

            <button
              ref={prevRef}
              type="button"
              aria-label="Previous products"
              className="
                text-[20px]
                text-[#222]
                cursor-pointer
                hover:text-[#c89b72]
                transition-all
                duration-300
              "
            >
              <FaChevronLeft />
            </button>

            <button
              ref={nextRef}
              type="button"
              aria-label="Next products"
              className="
                text-[20px]
                text-[#222]
                cursor-pointer
                hover:text-[#c89b72]
                transition-all
                duration-300
              "
            >
              <FaChevronRight />
            </button>

          </div>

        </div>


        {/* ================= SWIPER ================= */}

        <Swiper
          modules={[Navigation]}

          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}

          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}

          loop={true}

          spaceBetween={16}

          slidesPerView={5}

          breakpoints={{
            0: {
              slidesPerView: 1,
            },

            640: {
              slidesPerView: 2,
            },

            768: {
              slidesPerView: 3,
            },

            1024: {
              slidesPerView: 4,
            },

            1280: {
              slidesPerView: 5,
            },
          }}
        >

          {relatedProducts.map((product) => (

            <SwiperSlide key={product.id}>

              <ProductCard product={product} />

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}