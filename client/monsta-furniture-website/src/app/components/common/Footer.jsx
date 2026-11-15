import Link from "next/link";
import Image from "next/image";

import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaYoutube,
    FaTelegramPlane,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-white pt-20">

            <div className="max-w-7xl mx-auto px-4">

                {/* Top Footer */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Contact */}

                    <div>

                        <h3 className="text-4xl font-bold mb-10">
                            Contact Us
                        </h3>

                        <div className="space-y-5 text-lg text-gray-600">

                            <p className="hover:text-[#c89b72] transition cursor-pointer">
                                Address: Claritas est etiam processus dynamicus
                            </p>

                            <p className="hover:text-[#c89b72] transition cursor-pointer">
                                Phone: 98745612330
                            </p>

                            <p className="hover:text-[#c89b72] transition cursor-pointer">
                                Email: furniture@gmail.com
                            </p>

                        </div>

                        {/* Social Icons */}

                        <div className="flex gap-4 mt-10">

                            {[
                                FaFacebookF,
                                FaInstagram,
                                FaTwitter,
                                FaYoutube,
                                FaTelegramPlane,
                            ].map((Icon, index) => (
                                <div
                                    key={index}
                                    className="
                    w-14
                    h-14
                    rounded-full
                    border
                    border-gray-300
                    flex
                    items-center
                    justify-center
                    text-gray-500
                    text-xl
                    hover:bg-[#c89b72]
                    hover:border-[#c89b72]
                    hover:text-white
                    transition
                    cursor-pointer
                  "
                                >
                                    <Icon />
                                </div>
                            ))}

                        </div>

                    </div>

                    {/* Information */}

                    <div>

                        <h3 className="text-4xl font-bold mb-10">
                            Information
                        </h3>

                        <ul className="space-y-5">

                            <li>
                                <Link
                                    href="/about-us"
                                    className="text-lg text-gray-600 hover:text-[#c89b72] transition"
                                >
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/contact-us"
                                    className="text-lg text-gray-600 hover:text-[#c89b72] transition"
                                >
                                    Contact Us
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="#"
                                    className="text-lg text-gray-600 hover:text-[#c89b72] transition"
                                >
                                    Frequently Questions
                                </Link>
                            </li>

                        </ul>

                    </div>

                    {/* My Account */}

                    <div>

                        <h3 className="text-4xl font-bold mb-10">
                            My Account
                        </h3>

                        <ul className="space-y-5">

                            {[
                                "My Dashboard",
                                "Wishlist",
                                "Cart",
                                "Checkout",
                            ].map((item) => (
                                <li key={item}>
                                    <Link
                                        href="#"
                                        className="text-lg text-gray-600 hover:text-[#c89b72] transition"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Top Rated Products */}

                    <div>

                        <h3 className="text-4xl font-bold mb-10">
                            Top Rated Products
                        </h3>

                        {/* Product 1 */}

                        <div className="flex gap-5 pb-6 border-b">

                            <Image
                                src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg"
                                alt="product"
                                width={110}
                                height={110}
                                unoptimized
                            />

                            <div>

                                <p className="text-gray-500 hover:text-[#c89b72] transition cursor-pointer">
                                    Wooden Mirrors
                                </p>

                                <h4 className="text-2xl font-semibold mt-2 hover:text-[#c89b72] transition cursor-pointer">
                                    Winona Mirror
                                </h4>

                                <div className="flex gap-3 mt-4">

                                    <span className="line-through text-gray-500">
                                        Rs. 2,000
                                    </span>

                                    <span className="text-[#c89b72] font-semibold">
                                        Rs. 1,500
                                    </span>

                                </div>

                            </div>

                        </div>

                        {/* Product 2 */}

                        <div className="flex gap-5 pt-6">

                            <Image
                                src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1620077669499Erica%20Bookshelfs_brown.jpg"
                                alt="product"
                                width={110}
                                height={110}
                                unoptimized
                            />

                            <div>

                                <p className="text-gray-500 hover:text-[#c89b72] transition cursor-pointer">
                                    Cabinets and Sideboard
                                </p>

                                <h4 className="text-2xl font-semibold mt-2 hover:text-[#c89b72] transition cursor-pointer">
                                    Louise Cabinet
                                </h4>

                                <div className="flex gap-3 mt-4">

                                    <span className="line-through text-gray-500">
                                        Rs. 28,000
                                    </span>

                                    <span className="text-[#c89b72] font-semibold">
                                        Rs. 23,000
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Middle Menu */}

                <div className="border-t border-b mt-20 py-8">

                    <div className="flex flex-wrap justify-center gap-16">

                        {[
                            "Home",
                            "Online Store",
                            "Privacy Policy",
                            "Terms Of Use",
                        ].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                className="text-2xl text-gray-700 hover:text-[#c89b72] transition"
                            >
                                {item}
                            </Link>
                        ))}

                    </div>

                </div>

                {/* Copyright */}

                <div className="py-10 text-center">

                    <p className="text-xl text-gray-700">
                        All Rights Reserved By Furniture | © 2026
                    </p>

                    {/* Payment Logos */}

                    {/* Payment Logos */}

                    <div className="flex justify-center mt-8">
                        <Image
                            src="https://wscubetech.co/Assignments/furniture/public/frontend/img/icon/papyel2.png"
                            alt="Payment Methods"
                            width={260}
                            height={40}
                            unoptimized
                            className="object-contain"
                        />
                    </div>

                </div>

            </div>

        </footer>
    );
}