"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import ProductCard from "./ProductCard";
import bestSellingProducts from "@/data/bestSellingData";

export default function BestSellingProducts() {
  return (
    <section className="py-20">

      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}

        <div className="flex justify-between items-center mb-10">

          <div className="flex items-center gap-6 flex-1">

            <h2 className="text-5xl font-bold whitespace-nowrap">
              Bestselling Products
            </h2>

            <div className="h-px bg-gray-300 w-full"></div>

          </div>


          {/* Navigation */}

          <div className="flex gap-4 ml-8">

            <button
              className="
                best-prev
                text-2xl
                hover:text-[#c89b72]
                transition
              "
            >
              <FaChevronLeft />
            </button>

            <button
              className="
                best-next
                text-2xl
                hover:text-[#c89b72]
                transition
              "
            >
              <FaChevronRight />
            </button>

          </div>

        </div>


        {/* Swiper */}

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: ".best-prev",
            nextEl: ".best-next",
          }}
          autoplay={{
            delay: 3500,
          }}
          loop={true}
          spaceBetween={25}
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

            1400: {
              slidesPerView: 5,
            },
          }}
        >

          {bestSellingProducts.map((product) => (

            <SwiperSlide key={product.id}>

              <ProductCard product={product} />

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}