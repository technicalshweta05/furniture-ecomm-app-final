export default function Newsletter() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">

        {/* Heading */}

        <div className="text-center">

          <h2 className="text-4xl font-bold text-[#222]">
            Our Newsletter
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Get E-mail updates about our latest shop and special offers.
          </p>

        </div>

        {/* Newsletter Form */}

        <form className="mt-12 max-w-4xl mx-auto">

          <div className="flex flex-col md:flex-row">

            {/* Email */}

            <input
              type="email"
              placeholder="Email address..."
              className="
                w-full
                md:w-[70%]
                h-16
                px-6
                border
                border-gray-300
                text-lg
                outline-none
                rounded-t-md
                md:rounded-l-md
                md:rounded-tr-none
                md:rounded-br-none
                focus:border-[#c89b72]
              "
            />

            {/* Button */}

            <button
              type="submit"
              className="
                w-full
                md:w-[30%]
                h-16
                bg-[#c89b72]
                text-white
                text-2xl
                font-semibold
                rounded-b-md
                md:rounded-r-md
                md:rounded-bl-none
                md:rounded-tl-none
                transition-all
                duration-300
                hover:bg-black
                hover:text-white
              "
            >
              Subscribe
            </button>

          </div>

        </form>

      </div>
    </section>
  );
}