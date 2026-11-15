"use client";

import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import ProductCard from "../home-components/ProductCard";

export default function UpsellProducts() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const upsellProducts = [
    {
      id: 1,
      name: "Louise Cabinet",
      category: "Cabinets and Sideboard",
      oldPrice: 28000,
      price: 23000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg",
    },

    {
      id: 2,
      name: "Erica Bookshelfs",
      category: "Bookshelves",
      oldPrice: 38000,
      price: 30000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620077669499Erica%20Bookshelfs_brown.jpg",
    },

    {
      id: 3,
      name: "Hrithvik Stool",
      category: "Side and End Tables",
      oldPrice: 7000,
      price: 6000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg",
    },

    {
      id: 4,
      name: "Caroline Study Tables",
      category: "Nest Of Tables",
      oldPrice: 3000,
      price: 2500,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg",
    },

    {
      id: 5,
      name: "Godfrey Coffee Table Set",
      category: "Coffee Table Sets",
      oldPrice: 3000,
      price: 2200,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828302132Godfrey%20Coffee%20Table%20Set__.jpg",
    },

    {
      id: 6,
      name: "Louise Cabinet",
      category: "Cabinets and Sideboard",
      oldPrice: 28000,
      price: 23000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg",
    },

    {
      id: 7,
      name: "Erica Bookshelfs",
      category: "Bookshelves",
      oldPrice: 38000,
      price: 30000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620077669499Erica%20Bookshelfs_brown.jpg",
    },

    {
      id: 8,
      name: "Hrithvik Stool",
      category: "Side and End Tables",
      oldPrice: 7000,
      price: 6000,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg",
    },

    {
      id: 9,
      name: "Caroline Study Tables",
      category: "Nest Of Tables",
      oldPrice: 3000,
      price: 2500,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg",
    },

    {
      id: 10,
      name: "Godfrey Coffee Table Set",
      category: "Coffee Table Sets",
      oldPrice: 3000,
      price: 2200,
      image:
        "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828302132Godfrey%20Coffee%20Table%20Set__.jpg",
    },
  ];

  return (
    <section className="py-[70px] bg-white">

      <div className="max-w-[1400px] mx-auto px-[20px]">

        {/* Heading */}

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
            Upsell Products
          </h2>

          {/* Horizontal Line */}

          <div className="h-px bg-gray-300 flex-1"></div>

          {/* Arrows */}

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


        {/* Swiper */}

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

          {upsellProducts.map((product) => (

            <SwiperSlide key={product.id}>

              <ProductCard product={product} />

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}