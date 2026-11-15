"use client";

import { useState } from "react";

export default function CategorySidebar() {
  const [price, setPrice] = useState(200000);

  const categories = [
    "Side and End Tables",
    "Nest Of Tables",
    "Coffee Table Sets",
    "Coffee Tables",
    "Dining Tables",
  ];

  const materials = [
    "Rose Wood",
    "Teak Wood",
    "Satin Wood",
    "Sal Wood",
    "Marandi Wood",
    "Mahogany Wood",
    "Mulberry Wood",
    "JackFruit",
  ];

  const colors = [
    "Burnt Amber",
    "Golden Teak",
    "Carbon Black",
    "Faded Oak",
    "Weathered French Grey",
    "Faded Ochre",
    "Weathered Walnut",
    "Cobalt Blue",
    "Mango Green",
    "Black Finish",
  ];

  return (
    <aside className="w-full lg:w-[220px] shrink-0">

      {/* Categories */}

      <h2 className="text-[18px] font-bold font-serif leading-snug mb-[25px]">
        Categories
      </h2>

      <h3 className="text-[15px] font-bold font-serif leading-snug mb-[15px]">
        Tables
      </h3>

      <div className="space-y-[15px]">

        {categories.map((category) => (
          <label
            key={category}
            className="flex items-center gap-[10px] text-[12px] text-gray-600 cursor-pointer"
          >
            <input
              type="checkbox"
              className="w-[13px] h-[13px] accent-[#c89b72]"
            />

            <span>{category}</span>
          </label>
        ))}

      </div>

      {/* Mirror */}

      <div className="border-b border-gray-200 pb-[15px] mt-[25px]">

        <h3 className="text-[15px] font-bold font-serif leading-snug">
          Mirror
        </h3>

      </div>

      {/* Living Storage */}

      <div className="border-b border-gray-200 pb-[15px] mt-[25px]">

        <h3 className="text-[15px] font-bold font-serif leading-snug">
          Living Storage/collections
        </h3>

      </div>

      {/* Material */}

      <div className="mt-[25px]">

        <h2 className="text-[20px] font-bold font-serif leading-snug mb-[25px]">
          Material
        </h2>

        <div className="space-y-[15px]">

          {materials.map((material) => (
            <label
              key={material}
              className="flex items-center gap-[10px] text-[12px] text-gray-600 cursor-pointer"
            >
              <input
                type="checkbox"
                className="w-[13px] h-[13px] accent-[#c89b72]"
              />

              <span>{material}</span>
            </label>
          ))}

        </div>

      </div>

      {/* Color */}

      <div className="border-t border-gray-200 mt-[25px] pt-[25px]">

        <h2 className="text-[20px] font-bold font-serif leading-snug mb-[25px]">
          Color
        </h2>

        <div className="space-y-[15px]">

          {colors.map((color) => (
            <label
              key={color}
              className="flex items-center gap-[10px] text-[12px] text-gray-600 cursor-pointer"
            >
              <input
                type="checkbox"
                className="w-[13px] h-[13px] accent-[#c89b72]"
              />

              <span>{color}</span>
            </label>
          ))}

        </div>

      </div>

      {/* Price */}

      <div className="border-t border-gray-200 mt-[25px] pt-[25px]">

        <h2 className="text-[20px] font-bold font-serif leading-snug mb-[25px]">
          Filter By Price
        </h2>

        <input
          type="range"
          min="0"
          max="200000"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full accent-[#c89b72]"
        />

        <div className="flex justify-between mt-[10px]">

          <span className="text-[11px] text-gray-600">
            Rs. 0
          </span>

          <span className="text-[11px] text-gray-600">
            Rs. {price}
          </span>

        </div>

        <button
          className="
          mt-[10px]
          bg-[#222]
          text-white
          text-[11px]
          px-[15px]
          py-[7px]
          hover:bg-[#c89b72]
          transition
          duration-300
          "
        >
          Filter
        </button>

      </div>

    </aside>
  );
}