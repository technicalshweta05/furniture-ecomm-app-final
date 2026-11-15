"use client";

import { FaMapMarkedAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function ContactForm() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left Side */}

          <div>

            <h2 className="text-4xl font-bold text-[#222] mb-10">
              Contact Us
            </h2>

            <div className="space-y-0">

              {/* Address */}

              <div className="flex items-center gap-4 border-t border-gray-200 py-5">

                <FaMapMarkedAlt className="text-gray-700 text-lg" />

                <p className="text-gray-700 text-lg">
                  Address : Claritas est etiam processus dynamicus
                </p>

              </div>

              {/* Phone */}

              <div className="flex items-center gap-4 border-t border-gray-200 py-5">

                <FaPhoneAlt className="text-gray-700 text-lg" />

                <p className="text-gray-700 text-lg">
                  98745612330
                </p>

              </div>

              {/* Email */}

              <div className="flex items-center gap-4 border-t border-b border-gray-200 py-5">

                <FaEnvelope className="text-gray-700 text-lg" />

                <p className="text-gray-700 text-lg">
                  furniture@gmail.com
                </p>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div>

            <h2 className="text-4xl font-bold text-[#222] mb-8">
              Tell Us Your Question
            </h2>

            <form className="space-y-7">

              {/* Name */}

              <div>

                <label className="block mb-3 font-semibold text-lg">
                  Your Name (required)
                </label>

                <input
                  type="text"
                  placeholder="Name *"
                  className="w-full h-14 border border-gray-300 px-5 outline-none focus:border-[#c89b72]"
                />

              </div>

              {/* Email */}

              <div>

                <label className="block mb-3 font-semibold text-lg">
                  Your Email (required)
                </label>

                <input
                  type="email"
                  placeholder="Email *"
                  className="w-full h-14 border border-gray-300 px-5 outline-none focus:border-[#c89b72]"
                />

              </div>

              {/* Mobile */}

              <div>

                <label className="block mb-3 font-semibold text-lg">
                  Your Mobile Number (required)
                </label>

                <input
                  type="tel"
                  placeholder="Mobile Number *"
                  className="w-full h-14 border border-gray-300 px-5 outline-none focus:border-[#c89b72]"
                />

              </div>

              {/* Subject */}

              <div>

                <label className="block mb-3 font-semibold text-lg">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Subject *"
                  className="w-full h-14 border border-gray-300 px-5 outline-none focus:border-[#c89b72]"
                />

              </div>

              {/* Message */}

              <div>

                <label className="block mb-3 font-semibold text-lg">
                  Your Message
                </label>

                <textarea
                  rows="8"
                  placeholder="Message *"
                  className="w-full border border-gray-300 p-5 outline-none resize-none focus:border-[#c89b72]"
                ></textarea>

              </div>

              {/* Button */}

              <button
                type="submit"
                className="
                  bg-[#222]
                  text-white
                  px-10
                  py-4
                  text-lg
                  font-semibold
                  transition-all
                  duration-300
                  hover:bg-[#c89b72]
                "
              >
                Send
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}