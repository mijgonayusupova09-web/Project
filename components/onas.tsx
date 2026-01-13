import Image from "next/image";
import img1 from "../public/Frame 1261154794.png";
import img2 from "../public/Frame 1261154794 (2).png";
import img3 from "../public/Frame 1261154794 (2).png";
import img4 from "../public/unsplash_U2BI3GMnSSE (1).png";
import img5 from "../public/unsplash_pYlBAu3de0w.png";
import img6 from "../public/unsplash_nC6CyrVBtkU.png";
import img7 from "../public/Frame 1261154794 (3).png";
import img8 from "../public/Frame 1261154794 (4).png";
import img9 from "../public/Frame 1261154794 (5).png";
import "../app/globals.css";

export const Onas = () => {
  return (
    <div className="w-[98%] mx-auto">
      <div className="text-center">
        <h1 className="font-bold text-4xl sm:text-[40px] xs:text-2xl">О нас</h1>
        <hr className="w-[120px] h-[3px] text-[#FFA900] bg-[#FFA900] mx-auto mt-2" />
        <p className="mt-5 text-xl sm:text-lg xs:text-base">
          Мы ведущая торгово-дистрибьюторская компания, специализирующаяся на импорте и реализации
          широкой категории товаров по всему Таджикистану
        </p>
      </div>
      <div className="flex flex-wrap justify-between items-start mt-16 gap-8">
        <div className="flex-1 min-w-[280px]">
          <h1 className="text-[#FFA900] font-bold text-lg">Ценности</h1>
          <p className="mt-5 ml-5 text-base sm:text-sm xs:text-xs">
            Стремление к качественному обслуживанию, укрепление доверия клиентов и постоянное развитие.
            Мы гордимся своей репутацией лидера и надёжного партнёра, который способствует доступности
            лучших товаров для бизнеса и населения Таджикистана.
          </p>

          <h1 className="text-[#FFA900] font-bold text-lg mt-5">Цели</h1>
          {[{img: img1, text: "Открытие РЦБ в ГБАО"},
            {img: img2, text: "Расширение портфеля"},
            {img: img3, text: "Улучшить сервис обслуживания"}].map((item, i) => (
            <div key={i} className="flex items-center gap-5 mt-5 ml-5">
              <Image src={item.img} alt="" />
              <p className="text-base sm:text-sm xs:text-xs">{item.text}</p>
            </div>
          ))}

          <p className="mt-5 ml-5 text-base sm:text-sm xs:text-xs">
            На сегодняшний день компания «Капитал-Т» – современная, развивающаяся компания с большим потенциалом и перспективами.
          </p>
        </div>

        <div className="flex-1 min-w-[280px]">
          <Image src={img4} alt="" className="w-full h-auto" />
          <div className="flex gap-5 mt-5">
            <Image src={img5} alt="" className="w-1/2 sm:w-[300px] xs:w-full h-[200px]" />
            <Image src={img6} alt="" className="w-1/2 sm:w-[300px] xs:w-full h-[200px]" />
          </div>
        </div>
      </div>

      <div className="map mt-16 bg-cover bg-center" style={{ backgroundImage: "url('/map-base 2.png')" }}>
        <div className="flex flex-wrap justify-between gap-8 p-5">
          <div className="flex-1 min-w-[280px]">
            <div className="flex gap-2 items-center">
              <Image src={img7} alt="" />
              <div>
                <h1 className="text-lg font-bold">24 года</h1>
                <p className="text-gray-500 text-sm">обслуживаем города и районы по всему Таджикистану</p>
              </div>
            </div>

            <div className="flex gap-8 mt-8 flex-wrap">
              <div>
                <Image src={img8} alt="" />
                <h1 className="text-xl font-bold">300</h1>
                <p className="text-gray-500 text-sm">сплоченных сотрудников</p>
              </div>
              <div>
                <Image src={img9} alt="" />
                <h1 className="text-xl font-bold">100 т +</h1>
                <p className="text-gray-500 text-sm">общий объем доставок в день</p>
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-[280px]">
            <p className="font-bold mb-3">Основные офисы</p>
            <div className="flex flex-wrap gap-5 text-center ">
              {["Душанбе", "Худжанд"].map((city) => (
                <div key={city} className="w-[220px] sm:w-[180px]  xs:w-full h-[80px] rounded-xl shadow flex flex-col items-center justify-cente text-center">
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-geo-alt-fill" viewBox="0 0 16 16">
                      <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                    </svg>
                    <p className="font-bold">{city}</p>
                  </div>
                  <p className="text-[13px]">+992 88 888 0101</p>
                  <p className="text-[12px]">улица М.Назаршоева 143</p>
                </div>
              ))}
            </div>

            <h1 className="font-bold mt-8 mb-3">Филиалы со складом и торговой командой</h1>
            <div className="flex flex-wrap gap-3">
              {["Турсунзаде","Истаравшан","Пянджакент","Исфара","Бохтар","Восеъ","Гарм"].map((city, i) => (
                <button key={i} className=" shadow text-[13px] w-[100px] sm:w-[80px] xs:w-full h-[30px] rounded-md">
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
