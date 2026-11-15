import ProductTabs from "./ProductTabs";

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-white">

      <div className="max-w-7xl mx-auto px-4">

        {/* Section Heading */}

        <div className="text-center mb-12">

          <h2
            className="
            text-4xl
            font-bold
            text-[#222]
            "
          >
            Our Products
          </h2>

          <p
            className="
            text-gray-500
            mt-3
            "
          >
            Discover our latest furniture collection.
          </p>

        </div>

        {/* Product Tabs */}

        <ProductTabs />

      </div>

    </section>
  );
}