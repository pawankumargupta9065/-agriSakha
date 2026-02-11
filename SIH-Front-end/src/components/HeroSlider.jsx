import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import farmer1 from "../assets/farmersimg/greenforce-staffing-bYZn_C-RswQ-unsplash.jpg";
import farmer2 from "../assets/farmersimg/jed-owen-1JgUGDdcWnM-unsplash.jpg";
import farmer3 from "../assets/farmersimg/powderymildew3.webp";
import farmer4 from "../assets/farmersimg/rajesh-ram-HOOKgN_zIY8-unsplash.jpg";
import farmer5 from "../assets/farmersimg/zoe-richardson-D_VjFp1ds1Y-unsplash.jpg";

export default function HeroSlider() {
  const swiperRef = useRef(null);

  const images = [
    { url: farmer1, title: "Empowering Farmers" },
    { url: farmer2, title: "Smart Agriculture" },
    { url: farmer3, title: "Healthy Crops" },
    { url: farmer4, title: "Indian Farming Future" },
    { url: farmer5, title: "Organic Growth" },
  ];

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl shadow-xl"
      onMouseEnter={() => swiperRef.current?.autoplay.stop()}
      onMouseLeave={() => swiperRef.current?.autoplay.start()}
    >
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        modules={[Autoplay, Pagination, EffectFade]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        effect="fade"
        pagination={{ clickable: true }}
        className="h-[260px] sm:h-[320px] md:h-[420px]"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <img
                src={img.url}
                alt={img.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

              {/* Text Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-white text-xl sm:text-2xl md:text-4xl font-bold mb-3 drop-shadow-lg">
                  {img.title}
                </h2>

                <button
                  className="px-6 py-2 sm:px-8 sm:py-3 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold transition duration-300 shadow-lg"
                >
                  Explore Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* LEFT ARROW */}
      <button
        onClick={() => swiperRef.current.slidePrev()}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full z-10 transition"
      >
        ❮
      </button>

      {/* RIGHT ARROW */}
      <button
        onClick={() => swiperRef.current.slideNext()}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full z-10 transition"
      >
        ❯
      </button>
    </div>
  );
}
