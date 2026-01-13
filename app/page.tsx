"use client";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";

import bannerPhone from "../public/unsplash_nbRgZltoOck (1).png";
import bannerLaptop from "../public/image 27.png";
import bannerAccessories from "../public/image 26.png";
import Image from "next/image";
import Link from "next/link";
import { Onas } from "../components/onas";
import { Carta } from "../components/carta";
import { Infarmatsiya } from "../components/infarmatsiya";
import { Parametri } from "../components/parametri";
import { Novosti } from "../components/novosti";
import { Vakansi } from "../components/vakansi";

// Banner data
const banners = [
  {
    image: bannerPhone,
    title: "«Капитал-Т»",
    subtitle: "Надежный партнер для успешного роста вашего бизнеса",
    link: "/category/phones",
  },
  {
    image: bannerLaptop,
    title: "«Капитал-Т»",
    subtitle: "Надежный партнер для успешного роста вашего бизнеса",
    link: "/category/laptops",
  },
  {
    image: bannerAccessories,
    title: "«Капитал-Т»",
    subtitle: "Надежный партнер для успешного роста вашего бизнеса",
    link: "/category/accessories",
  },
];

export default function Page() {
  return (
    <div className="w-[96%] m-auto space-y-16 mt-[100px]">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        effect="fade"
        loop
        className="mb-12 rounded-2xl overflow-hidden shadow-lg"
      >
        {banners.map((b, i) => (
          <SwiperSlide key={i}>
  <div className="relative h-64 md:h-96 overflow-hidden group">
    <Image
      src={b.image}
      alt={b.title}
      className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-[4000ms] ease-out"
    />
    <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start p-6 md:p-10">
      <h2 className="text-white text-3xl md:text-5xl font-bold drop-shadow-lg">
        {b.title}
      </h2>
      <p className="text-gray-200 mt-2 md:text-lg drop-shadow-md">
        {b.subtitle}
      </p>
      <Link
        href={b.link}
        className="mt-4 inline-block bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg transition"
      >
        Стать партнером
      </Link>
    </div>
  </div>
</SwiperSlide>

        ))}
      </Swiper>


      <div id="onas" className="scroll-mt-24"><Onas /></div>
      <div id="carta" className="scroll-mt-24"><Carta /></div>
      <div id="infarmatsiya" className="scroll-mt-24"><Infarmatsiya /></div>
      <div id="parametri" className="scroll-mt-24"><Parametri /></div>
      <div id="novosti" className="scroll-mt-24"><Novosti /></div>
      <div id="vakansi" className="scroll-mt-24"><Vakansi /></div>
    <div id="partner" className="h-[460px] pb-[20px] mt-[80px] flex justify-between items-center bg-[#E5E7EB]  rounded-[10px] p-[20px]">
  <div>
    <h1 className="font-bold text-[40px]">Стать партнёром</h1>
    <input className="w-[400px] h-[50px] mt-[20px] rounded-[20px] bg-[white] border-none pl-[12px]" placeholder="Имя фамилия" type="text" /> <br />
    <input className="w-[400px] h-[50px] mt-[20px] rounded-[20px] bg-[white] border-none pl-[12px]" placeholder="Название компании" type="text" />
    <div className="flex gap-[30px] mt-[20px]"></div>
    <input className="w-[190px] h-[50px] rounded-[20px] bg-[white] border-none pl-[12px]" placeholder="Телефон" type="text" />
    <input className="w-[190px] h-[50px] ml-[20px] rounded-[20px] bg-[white] border-none pl-[12px]" placeholder="E-mail" type="text" />
    <textarea className="w-[400px] h-[100px] mt-[20px] rounded-[20px] bg-[white] border-none pl-[12px] pt-[10px]" placeholder="Загрузить предложение" />
    <div className="w-[400px] h-[50px] mt-[10px] flex justify-center items-center rounded-[20px] bg-[#1E293B] text-[white]">
      <h1>Отправить</h1>
    </div>
  </div>

  <div>
    <iframe className="w-[700px] h-[300px]" src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d11868.097579339294!2d68.7512681!3d38.52288105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sru!2s!4v1768116776302!5m2!1sru!2s" style={{ border: 0 }} loading="lazy"></iframe>
    <div className="mt-[20px] flex gap-[20px]">
      <input className="w-[330px] h-[50px] rounded-[20px] bg-[white] border-none pl-[130px]" placeholder="contact@company.com" type="text" />
      <input className="w-[330px] h-[50px] rounded-[20px] bg-[white] border-none pl-[130px]" placeholder="+992 88 888 0101" type="text" />
    </div>
  </div>
</div>

    </div>
  );
}

