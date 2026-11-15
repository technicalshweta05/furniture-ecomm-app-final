export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">

        {/* Spinner */}
        <div
          className="
            w-12
            h-12
            border-4
            border-gray-200
            border-t-[#c89b72]
            rounded-full
            animate-spin
            mx-auto
            mb-5
          "
        ></div>

        <h2 className="font-serif text-2xl font-semibold text-[#222]">
          Loading...
        </h2>

        <p className="text-gray-500 mt-2">
          Please wait a moment
        </p>

      </div>
    </div>
  );
}