"use client";

import Breadcrumbs from "../components/common/Breadcrumbs";
import EmptyCart from "../components/cart-components/EmptyCart";
import CartTable from "../components/cart-components/CartTable";

import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems } = useCart();

  return (
    <>
      <Breadcrumbs title="Shopping Cart" />

      <section className="py-[40px]">

        <div className="max-w-7xl mx-auto px-4">

          {cartItems.length === 0 ? (
            <EmptyCart />
          ) : (
            <CartTable />
          )}

        </div>

      </section>
    </>
  );
}