"use client";

import Image from "next/image";
import Link from "next/link";

import img5 from "../../public/image 19 (1).png";
import img1 from "../../public/image 19.png";
import img2 from "../../public/Masc icon.png";
import img3 from "../../public/image (6).png";
import img4 from "../../public/image (7).png";
import img6 from "../../public/image (8).png";

export default function Page() {
  return (
    <div className="w-[95%] m-auto mt-[90px]">
      <h1 className="font-bold text-[40px] text-center">Новости</h1>
      <hr className="w-[120px] h-[3px] text-[#FFA900] bg-[#FFA900] mx-auto mt-[10px]" />

  
      <div className="flex justify-between items-center mt-[80px]">
        <div>
          <h1 className="font-bold">
            Ведущая торгово-дистрибьюторская компания
          </h1>
          <p className="text-[#4B5563] text-[13px] mt-[10px]">
            «КАПИТАЛ-Т» - Одна из крупнейших дистрибьюторских компаний на <br />
            территории Республики Таджикистан...
          </p>

          <Link href="/novosti2" className="inline-flex gap-[20px] items-center mt-[20px] cursor-pointer">
            <span className="text-[#FFA900]">Подробнее</span>
            <Image src={img2} alt="arrow" />
          </Link>
        </div>

        <Image src={img5} alt="news" />
      </div>

      <div className="flex justify-center  gap-[40px] mt-[40px] flex-wrap">
        <Link
          href="/novosti2"
          className="block w-[300px] h-[350px] shadow rounded-[20px] p-[20px] cursor-pointer hover:scale-105 transition"
        >
          <Image src={img1} alt="" />
          <h1 className="font-bold text-[20px] mt-[20px]">Title</h1>
          <p className="text-[#4B5563] text-[12px] mt-[10px]">
            Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
          </p>
          <div className="flex gap-[20px] items-center mt-[20px]">
            <span className="text-[#FFA900]">Подробнее</span>
            <Image src={img2} alt="" />
          </div>
        </Link>

        <Link
          href="/novosti2"
          className="block w-[300px] h-[350px] shadow rounded-[20px] p-[20px] cursor-pointer hover:scale-105 transition"
        >
          <Image src={img3} alt="" />
          <h1 className="font-bold text-[20px] mt-[20px]">Title</h1>
          <p className="text-[#4B5563] text-[12px] mt-[10px]">
            Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
          </p>
          <div className="flex gap-[20px] items-center mt-[20px]">
            <span className="text-[#FFA900]">Подробнее</span>
            <Image src={img2} alt="" />
          </div>
        </Link>

        <Link
          href="/novosti2"
          className="block w-[300px] h-[350px] shadow rounded-[20px] p-[20px] cursor-pointer hover:scale-105 transition"
        >
          <Image src={img4} alt="" />
          <h1 className="font-bold text-[20px] mt-[20px]">Title</h1>
          <p className="text-[#4B5563] text-[12px] mt-[10px]">
            Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
          </p>
          <div className="flex gap-[20px] items-center mt-[20px]">
            <span className="text-[#FFA900]">Подробнее</span>
            <Image src={img2} alt="" />
          </div>
        </Link>

        <Link
          href="/novosti2"
          className="block w-[300px] h-[350px] ml-[700px] shadow rounded-[20px] p-[20px] cursor-pointer hover:scale-105 transition"
        >
          <Image src={img6} alt="" />
          <h1 className="font-bold text-[20px] mt-[20px]">Title</h1>
          <p className="text-[#4B5563] text-[12px] mt-[10px]">
            Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
          </p>
          <div className="flex gap-[20px] items-center mt-[20px]">
            <span className="text-[#FFA900]">Подробнее</span>
            <Image src={img2} alt="" />
          </div>
        </Link>
      </div>
    </div>
  );
}
