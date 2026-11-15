"use client";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { heroSlides } from "@/data/heroSlides";

export default function HeroSlider() {
  return (
    <section className="relative">

      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        loop={true}
        speed={900}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        className="heroSwiper"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-[220px] sm:h-[350px] md:h-[450px] lg:h-[560px]">

              <Image
                src={slide.image}
                alt="Hero Banner"
                fill
                priority
                className="object-cover"
              />

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}