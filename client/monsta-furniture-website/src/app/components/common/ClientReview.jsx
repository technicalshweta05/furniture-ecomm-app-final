"use client";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import { FaStar } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";

import clientReviews from "@/data/clientReviews";

export default function ClientReview() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-5xl mx-auto px-4">

        <Swiper
          modules={[Pagination]}
          slidesPerView={1}
          pagination={{
            clickable: true,
          }}
          autoplay={false}
          loop={false}
        >
          {clientReviews.map((client) => (
            <SwiperSlide key={client.id}>

              <div className="text-center">

                {/* Heading */}

                <h2 className="text-5xl font-bold text-[#222] mb-10">
                  What Our Customers Say ?
                </h2>

                {/* Review */}

                <p
                  className="
                    text-gray-600
                    text-xl
                    leading-10
                    max-w-5xl
                    mx-auto
                  "
                >
                  {client.review}
                </p>

                {/* Client Image */}

                <div className="mt-14 flex justify-center">

                  <Image
                    src={client.image}
                    alt={client.name}
                    width={90}
                    height={90}
                    unoptimized
                    className="rounded-full"
                  />

                </div>

                {/* Name */}

                <h3 className="mt-8 text-3xl font-bold">
                  {client.name}
                </h3>

                {/* Designation */}

                <p className="mt-3 text-gray-500 text-xl">
                  {client.designation}
                </p>

                {/* Stars */}

                <div className="flex justify-center gap-1 mt-8">

                  {[...Array(5)].map((_, index) => (
                    <FaStar
                      key={index}
                      className="text-[#c89b72] text-xl"
                    />
                  ))}

                </div>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>

      {/* Pagination Styling */}

      <style jsx global>{`
        .swiper-pagination {
          margin-top: 40px;
          position: relative;
        }

        .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: #e5e5e5;
          opacity: 1;
          margin: 0 6px !important;
        }

        .swiper-pagination-bullet-active {
          background: #c89b72;
        }
      `}</style>

    </section>
  );
}