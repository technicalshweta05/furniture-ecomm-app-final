import ProductDetails from "@/app/components/product-components/ProductDetails";
import RelatedProducts from "@/app/components/product-components/RelatedProducts";
import UpsellProducts from "@/app/components/product-components/UpsellProducts";

export const metadata = {
  title: "Louise Cabinet",
  description:
    "Buy Louise Cabinet from Monsta Furniture. A stylish and spacious wooden cabinet designed for modern storage needs.",
};

export default function LouiseCabinetPage() {
  return (
    <>
      <ProductDetails />

      <RelatedProducts />

      <UpsellProducts />
    </>
  );
}