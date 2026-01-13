"use client";

import { useState } from "react";
import Image from "next/image";
import img1 from "../public/image 9.png";
import Link from "next/link";
import { ModeToggle } from "./mode-toggle";


export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <nav className=" shadow-md pt-[10px] fixed z-10 w-[100%] top-0 left-0">
      <div className="flex items-center justify-between w-[95%] m-auto">
       <Link href="/"><Image src={img1} alt="Logo" className="w-12 h-12" /></Link>
       

        <div className="hidden md:flex space-x-6 ">
          <a href="#onas" className="hover:text-yellow-500">О нас</a>
          <a href="#carta" className="hover:text-yellow-500">Карта покрытия</a>
          <a href="#infarmatsiya" className="hover:text-yellow-500">Инфраструктура</a>
          <a href="#parametri" className="hover:text-yellow-500">Партнеры</a>
          <Link href="/novosti" className="hover:text-yellow-500">Новости</Link>
          <Link href="/vakansi" className="hover:text-yellow-500">Вакансии</Link>
        </div>

        <div className="flex items-center gap-[10px]">
          <ModeToggle />

          <button onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mt-2 flex flex-col space-y-2">
          <a href="#onas" onClick={handleLinkClick} className="hover:text-yellow-500">О нас</a>
          <a href="#carta" onClick={handleLinkClick} className="hover:text-yellow-500">Карта покрытия</a>
          <a href="#infarmatsiya" onClick={handleLinkClick} className="hover:text-yellow-500">Инфраструктура</a>
          <a href="#parametri" onClick={handleLinkClick} className="hover:text-yellow-500">Партнеры</a>
          <a href="#novosti" onClick={handleLinkClick} className="hover:text-yellow-500">Новости</a>
          <a href="#vakansi" onClick={handleLinkClick} className="hover:text-yellow-500">Вакансии</a>
          <a href="#partner" onClick={handleLinkClick} className="hover:text-yellow-500">Стать партнёром</a>
        </div>
      )}
      <br />
    </nav>

  );
};
