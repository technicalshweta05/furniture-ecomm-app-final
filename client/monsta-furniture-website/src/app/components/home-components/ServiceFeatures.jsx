import {
  FaGlobeAmericas,
  FaCheckCircle,
  FaRegClock,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    icon: FaGlobeAmericas,
    title: "Free Shipping",
    description: "Free shipping on all order",
  },
  {
    id: 2,
    icon: FaCheckCircle,
    title: "Money Return",
    description: "Back guarantee under 7 days",
  },
  {
    id: 3,
    icon: FaRegClock,
    title: "Online Support",
    description: "Support online 24 hours a day",
  },
];

export default function ServiceFeatures() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="group flex flex-col items-center text-center"
              >
                {/* Circle */}

                <div
                  className="
                    w-24
                    h-24
                    rounded-full
                    border-2
                    border-gray-800
                    flex
                    items-center
                    justify-center
                    transition-all
                    duration-300
                    group-hover:border-[#c89b72]
                  "
                >
                  <Icon
                    className="
                      text-3xl
                      text-gray-800
                      transition-all
                      duration-300
                      group-hover:text-[#c89b72]
                    "
                  />
                </div>

                {/* Title */}

                <h3
                  className="
                    mt-8
                    text-[38px]
                    font-bold
                    text-[#222]
                  "
                >
                  {service.title}
                </h3>

                {/* Description */}

                <p
                  className="
                    mt-4
                    text-gray-600
                    text-xl
                  "
                >
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
}