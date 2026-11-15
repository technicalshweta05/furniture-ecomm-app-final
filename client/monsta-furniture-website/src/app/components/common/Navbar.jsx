"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaChevronDown } from "react-icons/fa6";
import MegaMenu from "./MegaMenu";
import DropdownMenu from "./DropdownMenu";
import { megaMenus } from "@/data/menuData";

const menuItems = [
    {
        title: "HOME",
        href: "/",
    },
    {
        title: "LIVING",
        href: "#",
        dropdown: true,
    },
    {
        title: "SOFA",
        href: "#",
        dropdown: true,
    },
    {
        title: "PAGES",
        href: "#",
        dropdown: true,
    },
    {
        title: "CONTACT US",
        href: "/contact-us",
    },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="hidden lg:block border-b bg-white">

            <div className="max-w-7xl mx-auto">

                <ul className="flex justify-center items-center gap-12 h-20">

                    {menuItems.map((item) => (

                        <li key={item.title} className="relative group">

                            <Link
                                href={item.href}
                                className="flex items-center gap-2 font-semibold"
                            >
                                {item.title}

                                {item.dropdown && (
                                    <FaChevronDown className="text-xs" />
                                )}
                            </Link>

                            {item.title === "LIVING" && (
                                <MegaMenu menu={megaMenus.living} />
                            )}

                            {item.title === "SOFA" && (
                                <MegaMenu menu={megaMenus.sofa} />
                            )}

                            {item.title === "PAGES" && (
                                <DropdownMenu items={megaMenus.pages} />
                            )}

                        </li>

                    ))}

                </ul>

            </div>

        </nav>
    );
}