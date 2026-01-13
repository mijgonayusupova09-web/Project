"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState, useMemo } from "react";

const vacancies = [
  { title: "Торговый представитель", exp: "Опыт от 1 года", city: "Душанбе", category: "Продажи", desc: "Супервайзер отдела продаж. Душанбе и РРП. Компания: Мы — развивающаяся компания." },
  { title: "Мерчандайзер", exp: "Опыт не нужен", city: "Душанбе", category: "Продажи", desc: "Полный рабочий день. Мы — крупнейшая дистрибьюторская компания." },
  { title: "Бухгалтер", exp: "Опыт от 3 лет", city: "Худжанд", category: "Финансы", desc: "Нужен сотрудник в бухгалтерию. Крупная компания." },
  { title: "Юрист", exp: "Опыт от 2 лет", city: "Душанбе", category: "Юриспруденция", desc: "Юридическое сопровождение компании." },
];

export default function VacanciesPage() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState(null);
  const [category, setCategory] = useState(null);

  const filtered = useMemo(() => {
    return vacancies.filter((v) => {
      const matchSearch = v.title.toLowerCase().includes(search.toLowerCase());
      const matchCity = city ? v.city === city : true;
      const matchCategory = category ? v.category === category : true;
      return matchSearch && matchCity && matchCategory;
    });
  }, [search, city, category]);

  return (
    <div className="w-[95%] max-w-[1200px] mx-auto mt-40 flex flex-col lg:flex-row gap-10">
      <aside className="w-full lg:w-[260px] rounded-xl p-5 shadow h-fit">
        <h3 className="font-semibold mb-4">Регионы</h3>
        <ul className="space-y-2 text-sm">
          {["Душанбе", "Худжанд"].map((c) => (
            <li
              key={c}
              onClick={() => setCity(city === c ? null : c)}
              className={`cursor-pointer ${city === c ? "text-orange-500 font-semibold" : ""}`}
            >
              {c}
            </li>
          ))}
        </ul>

        <hr className="my-5" />

        <h3 className="font-semibold mb-4">Категории</h3>
        <ul className="space-y-2 text-sm">
          {["Продажи", "Финансы", "Юриспруденция"].map((cat) => (
            <li
              key={cat}
              onClick={() => setCategory(category === cat ? null : cat)}
              className={`cursor-pointer ${category === cat ? "text-orange-500 font-semibold" : ""}`}
            >
              {cat}
            </li>
          ))}
        </ul>
      </aside>
      <main className="flex-1">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center lg:text-left">Вакансии</h1>
        <div className="flex items-cente shadow shadow-md rounded-full px-4 py-2 mb-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Введите вакансию"
            className="bg-transparent flex-1 outline-none text-sm"
          />
          <div className="bg-orange-400 p-2 rounded-full text-white">
            <Search size={18} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((v, i) => (
            <div key={i} className=" rounded-xl shadow p-6 flex flex-col">
              <div className="flex justify-between mb-2 flex-wrap gap-2">
                <span className="text-xs px-3 py-1 rounded-full">{v.exp}</span>
                <span className="text-xs text-gray-500">{v.city}</span>
              </div>
              <h2 className="font-bold text-lg">{v.title}</h2>
              <p className="text-sm text-gray-600 mt-2">{v.desc}</p>
              <div className="flex gap-3 mt-4 flex-wrap">
                <Link href="/vakansi2" className="inline-block">
                  <button className="bg-orange-400 text-white px-4 py-2 rounded-full text-sm">
                    Подробнее
                  </button>
                </Link>

                <button className="border border-orange-400 text-orange-400 px-4 py-2 rounded-full text-sm">
                  Подать заявку
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <p className="text-gray-500 col-span-full text-center">Ничего не найдено</p>}
        </div>
      </main>
    </div>
  );
}
