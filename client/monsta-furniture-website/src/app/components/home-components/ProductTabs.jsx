"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import productsData from "@/data/productsData";

const tabs = [
  {
    id: "featured",
    label: "Featured",
  },
  {
    id: "newArrivals",
    label: "New Arrivals",
  },
  {
    id: "onSale",
    label: "Onsale",
  },
];

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("featured");

  return (
  <>
    {/* Tabs */}

    <div className="flex justify-center mb-12">

      <div className="flex flex-wrap justify-center border border-gray-300">

        {tabs.map((tab) => (

          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-8
              md:px-10
              py-4
              font-semibold
              text-lg
              transition-all
              duration-300
              border-r
              last:border-r-0

              ${
                activeTab === tab.id
                  ? "border border-[#c89b72] text-[#c89b72] bg-white"
                  : "hover:text-[#c89b72]"
              }
            `}
          >
            {tab.label}
          </button>

        ))}

      </div>

    </div>

    {/* Products */}

    <div
      className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-4
      gap-8
      "
    >
      {productsData[activeTab].map((product) => (

        <ProductCard
          key={product.id}
          product={product}
        />

      ))}
    </div>
  </>
);
}