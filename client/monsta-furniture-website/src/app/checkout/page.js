
"use client";

import dynamic from "next/dynamic";

const CheckoutClient = dynamic(
  () => import("./CheckoutClient"),
  {
    ssr: false,
    loading: () => (
      <div className="py-20 text-center">
        Loading checkout...
      </div>
    ),
  }
);

export default function CheckoutPage() {
  return <CheckoutClient />;
}
