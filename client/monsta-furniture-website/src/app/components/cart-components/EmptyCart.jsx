"use client";

import Image from "next/image";

export default function EmptyCart() {
  return (
    <section className="bg-white">

      <div className="max-w-7xl mx-auto">

        {/* Empty Cart Image */}

        <div className="flex justify-center pt-[75px]">

          <Image
            src="https://wscubetech.co/Assignments/furniture/public/frontend/img/icon/my-Order.jpg"
            alt="Empty Shopping Cart"
            width={420}
            height={420}
            className="object-contain"
          />

        </div>

        {/* Empty Cart Message */}

        <p className="text-center text-[16px] text-gray-700 mt-[20px] pb-[30px]">
          Your shopping cart is empty!
        </p>

      </div>

    </section>
  );
}