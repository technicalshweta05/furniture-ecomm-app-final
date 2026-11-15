import Link from "next/link";

export default function MegaMenu({ menu }) {
  return (
    <div
      className={`
        absolute
        top-full
        left-1/2
        -translate-x-1/2
        ${menu.width}
        bg-white
        shadow-xl
        p-10
        invisible
        opacity-0
        translate-y-4
        group-hover:visible
        group-hover:opacity-100
        group-hover:translate-y-0
        transition-all
        duration-300
        z-50
      `}
    >
      <div className="grid grid-cols-3 gap-14">
        {menu.columns.map((column) => (
          <div key={column.heading}>
            <h3 className="text-[18px] font-bold uppercase mb-6">
              {column.heading}
            </h3>

            <ul className="space-y-4">
              {column.links.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-gray-500 hover:text-[#c89b72] transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}