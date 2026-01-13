import Image from "next/image"
import img1 from "../public/Frame 1261154809.png"
import img2 from "../public/logos_telegram.png"
import img3 from "../public/logos_whatsapp-icon.png"

export const Footer = () => {
  return (
    <div>
      <div className="w-[95%] mx-auto mt-[50px] flex flex-col md:flex-row justify-between items-center gap-[20px]">
        
        {/* Logo */}
        <Image src={img1} alt="" />

        {/* Menu */}
        <div className="flex flex-wrap justify-center gap-[15px] items-center text-sm sm:text-base">
          <p>О нас</p>
          <p>Карта покрытия</p>
          <p>Инфраструктура</p>
          <p>Партнеры</p>
          <p>Новости</p>
          <p>Вакансии</p>
        </div>

        {/* Social */}
        <div className="flex items-center gap-[20px]">
          <Image src={img2} alt="" />
          <Image src={img3} alt="" />
        </div>

      </div>

      <hr className="w-[95%] mx-auto my-[30px] text-[#E5E7EB]" />

      <h1 className="text-center text-[#9CA3AF] mb-[30px] text-xs sm:text-sm">
        Copyright © 2024 KAPITAL-T | All Rights Reserved
      </h1>
    </div>
  )
}
