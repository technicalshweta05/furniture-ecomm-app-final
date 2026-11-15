"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaChevronDown } from "react-icons/fa";

export default function TopBar() {
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const checkLogin = () => {
      const loginStatus = localStorage.getItem("isLoggedIn");

      setIsLoggedIn(loginStatus === "true");
    };

    checkLogin();

    window.addEventListener(
      "loginStatusChanged",
      checkLogin
    );

    return () => {
      window.removeEventListener(
        "loginStatusChanged",
        checkLogin
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");

    setIsLoggedIn(false);
    setShowDropdown(false);

    window.dispatchEvent(
      new Event("loginStatusChanged")
    );

    router.push("/");
  };

  return (
    <div className="border-b relative z-[9999] overflow-visible">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 text-sm overflow-visible">

        {/* Contact Information */}

        <div>
          Contact us 24/7 :

          <span className="ml-1">
            +91-98745612330
          </span>

          <span className="mx-2">
            /
          </span>

          furniture@gmail.com
        </div>


        {/* Right Side */}

        {!isLoggedIn ? (

          <div className="flex items-center gap-2">

            <Link
              href="/login"
              className="hover:text-[#c59b74] transition duration-300"
            >
              Login
            </Link>

            <span>/</span>

            <Link
              href="/register"
              className="hover:text-[#c59b74] transition duration-300"
            >
              Register
            </Link>

          </div>

        ) : (

          <div className="relative z-[99999]">

            {/* My Account */}

            <button
              type="button"
              onClick={() =>
                setShowDropdown(!showDropdown)
              }
              className="
                flex
                items-center
                gap-2
                hover:text-[#c59b74]
                transition
                duration-300
              "
            >
              My Account

              <FaChevronDown
                className={`
                  text-[10px]
                  transition-transform
                  duration-300
                  ${
                    showDropdown
                      ? "rotate-180"
                      : ""
                  }
                `}
              />

            </button>


            {/* Dropdown */}

            {showDropdown && (

              <div
                className="
                  absolute
                  right-0
                  top-full
                  mt-3
                  w-[180px]
                  bg-white
                  border
                  border-gray-200
                  shadow-2xl
                  z-[999999]
                "
              >

                <Link
                  href="/dashboard"
                  onClick={() =>
                    setShowDropdown(false)
                  }
                  className="
                    block
                    px-5
                    py-3
                    text-[#222]
                    bg-white
                    hover:bg-[#c89b72]
                    hover:text-white
                    transition
                    duration-300
                  "
                >
                  Dashboard
                </Link>


                <button
                  type="button"
                  onClick={handleLogout}
                  className="
                    block
                    w-full
                    text-left
                    px-5
                    py-3
                    text-[#222]
                    bg-white
                    hover:bg-[#c89b72]
                    hover:text-white
                    transition
                    duration-300
                  "
                >
                  Logout
                </button>

              </div>

            )}

          </div>

        )}

      </div>

    </div>
  );
}