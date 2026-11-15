import Link from "next/link";

export default function Breadcrumbs({ title, current }) {
  return (
    <section className="bg-[#f7f7f7] border-b text-center">

      <div className="max-w-7xl !mx-auto px-4 py-8">

        <h2 className="text-3xl font-semibold mb-2">
          {title}
        </h2>

        <div className="text-gray-500 text-sm">

          <Link
            href="/"
            className="hover:text-[#c89b72]"
          >
            Home
          </Link>

          <span className="mx-2">/</span>

          <span>{current}</span>

        </div>

      </div>

    </section>
  );
}