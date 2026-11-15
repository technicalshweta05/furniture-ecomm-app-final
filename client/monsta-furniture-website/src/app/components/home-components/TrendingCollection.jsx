import Link from "next/link";

export default function TrendingCollection() {
  return (
    <section className="py-16">

      <div className="w-full mx-auto px-4">

        <div
          className="relative overflow-hidden bg-center bg-cover bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/e9234fa4-3ff6-4a6e-a00e-0c9ff26e7b20-1670180400.jpg')",
          }}
        >
          {/* Overlay (optional) */}
          <div className="absolute inset-0 bg-white/10"></div>

          {/* Content */}

          <div className="relative z-10 flex items-center min-h-[520px]">

            <div
              className="
                max-w-xl
                ml-6
                md:ml-16
                transition-transform
                duration-500
                hover:scale-105
              "
            >
              <h2
                className="
                  text-4xl
                  md:text-6xl
                  font-bold
                  text-[#222]
                  leading-tight
                "
              >
                New Trending Collection
              </h2>

              <p className="mt-6 text-lg text-gray-700 pb-5">
                We Believe That Good Design is Always in Season
              </p>

              <Link
                href="/trending-collection"
                className="
    inline-flex
    items-center
    justify-center
    w-[238px]
    h-[62px]
    border
    border-[#c89b72]
    text-[#c89b72]
    font-semibold
    transition-all
    duration-300
    hover:bg-[#c89b72]
    hover:text-white
    
  "
              >
                SHOPPING NOW
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}