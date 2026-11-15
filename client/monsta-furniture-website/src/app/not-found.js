import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-5">

      <div className="text-center max-w-xl">

        {/* 404 */}

        <h1
          className="
            font-serif
            text-[100px]
            md:text-[150px]
            font-bold
            leading-none
            text-[#c89b72]
          "
        >
          404
        </h1>

        {/* Heading */}

        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#222] mt-6">
          Page Not Found
        </h2>

        {/* Description */}

        <p className="text-gray-500 text-[16px] leading-7 mt-4 mb-8">
          Sorry, the page you are looking for does not exist
          or may have been moved.
        </p>

        {/* Back Home */}

        <Link
          href="/"
          className="
            inline-block
            bg-[#222]
            text-white
            px-8
            py-3
            font-medium
            transition-all
            duration-300
            hover:bg-[#c89b72]
          "
        >
          BACK TO HOME
        </Link>

      </div>

    </div>
  );
}