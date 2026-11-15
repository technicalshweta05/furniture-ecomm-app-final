"use client";

import Image from "next/image";

export default function WhyChooseUs() {
  const leftItems = [
    {
      icon: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/why_choose_us/89df96b6-b70d-463b-affb-58a74d49ed6b-1670161065.jpg", 
      title: "100% Money Back Guarantee",
      desc: "Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim",
    },
    {
      icon: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/why_choose_us/eb6a7519-f0f9-469f-af25-4ba0536060fd-1670161090.jpg", 
      title: "Online Support 24/7",
      desc: "Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim",
    },
  ];

  const bottomCards = [
    {
      img: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/dbfbc372-1550-40ef-a372-19566e1776b2-1671213170.jpg",
      title: "What Do We Do?",
      desc: "Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.",
    },
    {
      img: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/0eb1dffc-23c4-4a66-bb02-f5028e3658d3-1671213170.jpg",
      title: "Our Mission",
      desc: "Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.",
    },
    {
      img: "https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/028a3c98-0fb9-4fc0-8e7c-0076d254de41-1671213170.jpg",
      title: "History Of Us",
      desc: "Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.",
    },
  ];

  return (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">

      {/* Heading */}

      <h2 className="text-center font-serif text-[44px] font-bold mb-20">
        Why Chose Us?
      </h2>

      {/* Top Section */}

      {/* ================= TOP SECTION ================= */}

<div className="flex flex-col lg:flex-row items-start gap-20 mb-24">

  {/* LEFT */}

  <div className="lg:w-[58%]">

    <h2 className="text-center font-serif text-[46px] font-bold text-[#222] mb-16">
      Why Chose Us?
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

      {leftItems.map((item, index) => (

        <div
          key={index}
          className="text-center"
        >

          <Image
            src={item.icon}
            alt={item.title}
            width={72}
            height={72}
            className="mx-auto mb-7"
          />

          <h3 className="font-serif font-bold text-[26px] leading-tight text-[#222] mb-5">
            {item.title}
          </h3>

          <p className="text-[17px] leading-8 text-[#666]">
            {item.desc}
          </p>

        </div>

      ))}

    </div>

  </div>

  {/* RIGHT */}

  <div className="lg:w-[42%] text-center">

    <div className="relative w-full h-[650px] overflow-hidden rounded-xl">

      <Image
        src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/why_choose_us/d86a55b7-bbd1-4565-86ad-b3463e728fdc-1760712425.jpg"
        alt="Creative Design"
        fill
        className="object-cover"
      />

    </div>

    <h3 className="font-serif text-[28px] font-bold mt-7 mb-4">
      Creative-Design
    </h3>

    <p className="max-w-md mx-auto text-[17px] leading-8 text-[#666]">
      Erat metus sodales eget dolor consectetuer,
      porta ut purus at et alias,
      nulla ornare velit amet enim God has created
      everything like air, water, tree and metal.
    </p>

  </div>

</div>

      
    
          
          

         

        {/* Bottom 3 Cards with Image */}
        <div className="grid md:grid-cols-3 gap-10">
          {bottomCards.map((card, i) => (
            <div key={i} className="text-center">
              <div className="relative w-full h-[250px] rounded-lg overflow-hidden mb-6">
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3 text-[#222]">
                {card.title}
              </h3>
              <p className="text-gray-600 leading-7 text-[15px]">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}