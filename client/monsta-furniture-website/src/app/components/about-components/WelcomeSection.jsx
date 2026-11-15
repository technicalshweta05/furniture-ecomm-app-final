import Image from "next/image";

export default function WelcomeSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* About Image */}

        <div className="relative w-full h-[260px] md:h-[450px] lg:h-[560px] overflow-hidden">

          <Image
            src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/983cc349-1718-4290-b7cd-c8eb20459536-1671213069.jpg"
            alt="About Monsta"
            fill
            className="object-cover"
          />

        </div>

        {/* Content */}

        <div className="max-w-6xl mx-auto text-center mt-10">

          <h2 className="text-3xl md:text-5xl font-bold text-[#222] mb-6">
            Welcome To Monsta!
          </h2>

          <p className="text-gray-600 text-[16px] leading-8 mb-8">
            Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse
            molestie consequat, vel illum dolore eu feugiat nulla facilisis at
            vero eros et accumsan et iusto odio dignissim qui blandit praesent
            luptatum zzril delenit augue duis dolore te feugait nulla facilisi.
            </p>
         </div>
        </div>
    </section>
  );
}           