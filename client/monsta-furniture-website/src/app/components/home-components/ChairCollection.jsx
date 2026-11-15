import Image from "next/image";
import chairCollectionData from "@/data/chairCollectionData";

export default function ChairCollection() {
  return (
    <section className="py-16 bg-white">

      <div className="max-w-7xl mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {chairCollectionData.map((item) => (

            <div
              key={item.id}
              className="group relative overflow-hidden cursor-pointer"
            >
              {/* Image */}

              <div className="relative h-[250px] lg:h-[270px]">

                <Image
                  src={item.image}
                  alt={item.heading}
                  fill
                  unoptimized
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                />

              </div>

              {/* Text */}

              <div className="absolute top-10 left-8 z-10">

                <p className="text-black text-[20px] mb-2">
                  {item.title}
                </p>

                <h2
                  className="
                  text-[40px]
                  font-bold
                  leading-none
                  text-black
                  "
                >
                  {item.heading}
                </h2>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}