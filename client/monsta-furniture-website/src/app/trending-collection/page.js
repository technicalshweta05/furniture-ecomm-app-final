"use client";

import { useState } from "react";

import Breadcrumbs from "../components/common/Breadcrumbs";
import CategorySidebar from "../components/trending-components/CategorySidebar";
import TrendingProducts from "../components/trending-components/TrendingProducts";

export default function TrendingCollection() {
  const [sort, setSort] = useState("Sort By");

  return (
    <>
      <Breadcrumbs title="Trending Collection" />

      <section className="py-[50px] bg-white">

        <div className="max-w-7xl mx-auto px-[15px]">

          <div className="flex flex-col lg:flex-row gap-[30px]">

            {/* LEFT SIDEBAR */}

            <CategorySidebar />

            {/* RIGHT PRODUCTS */}

            <div className="flex-1">

              {/* Sort Bar */}

              <div
                className="
                border
                border-gray-200
                h-[48px]
                flex
                items-center
                justify-end
                px-[15px]
                mb-[20px]
                "
              >

                <div className="flex items-center gap-[10px]">

                  <span className="text-[11px] text-gray-500">
                    Sort By :
                  </span>

                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="
                    border
                    border-gray-200
                    text-[11px]
                    px-[10px]
                    h-[32px]
                    outline-none
                    "
                  >
                    <option>Sort By</option>
                    <option>Price Low To High</option>
                    <option>Price High To Low</option>
                    <option>Newest</option>
                  </select>

                  <span className="text-[11px] text-gray-500 ml-[10px]">
                    Showing 1–12 of 19 results
                  </span>

                </div>

              </div>

              {/* Products */}

              <TrendingProducts />

              {/* Pagination */}

              <div
                className="
                border
                border-gray-200
                mt-[20px]
                h-[45px]
                flex
                items-center
                justify-center
                "
              >

                <div className="flex items-center">

                  <button
                    className="
                    text-[11px]
                    px-[10px]
                    py-[5px]
                    text-gray-500
                    hover:text-[#c89b72]
                    "
                  >
                    &lt;&lt; Previous
                  </button>

                  <button
                    className="
                    text-[11px]
                    px-[10px]
                    py-[5px]
                    bg-[#c89b72]
                    text-white
                    "
                  >
                    1
                  </button>

                  <button
                    className="
                    text-[11px]
                    px-[10px]
                    py-[5px]
                    text-gray-500
                    hover:text-[#c89b72]
                    "
                  >
                    2
                  </button>

                  <button
                    className="
                    text-[11px]
                    px-[10px]
                    py-[5px]
                    text-gray-500
                    hover:text-[#c89b72]
                    "
                  >
                    Next &gt;&gt;
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}