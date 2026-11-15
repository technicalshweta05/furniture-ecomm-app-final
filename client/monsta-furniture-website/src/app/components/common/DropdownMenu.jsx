import Link from "next/link";

export default function DropdownMenu({ items }) {
  return (
    <div
      className="
      absolute
      top-full
      left-0
      bg-white
      shadow-xl
      min-w-[250px]
      py-4
      invisible
      opacity-0
      translate-y-3
      group-hover:visible
      group-hover:opacity-100
      group-hover:translate-y-0
      transition-all
      duration-300
      z-50
      "
    >
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className="
            block
            px-8
            py-3
            text-gray-600
            hover:text-[#c89b72]
            transition
          "
        >
          {item.title}
        </Link>
      ))}
    </div>
  );
}