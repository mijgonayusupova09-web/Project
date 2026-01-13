import Image from 'next/image';
import img1 from '../../public/image 19 (2).png';
import img2 from '../../public/Masc icon.png';
import img3 from '../../public/image (6).png';
import img4 from '../../public/image (7).png';

export default function Novosti2Page() {
  return (
    <div className="w-[95%] max-w-[1200px] mx-auto mt-30">
      <div className="text-center mt-10">
        <Image src={img1} alt="" className="mx-auto rounded-xl" />
        <h1 className="font-bold mt-5 text-3xl md:text-4xl">Ведущая торгово-дистрибьюторская компания</h1>
        <hr className="w-[120px] h-[3px] text-[#FFA900] bg-[#FFA900] mx-auto mt-2" />
      </div>

      <div className="mt-10 space-y-8 text-justify md:text-left">
        <div>
          <h1 className="font-bold text-xl md:text-2xl">О компании</h1>
          <p className="mt-2 text-gray-700">
            «КАПИТАЛ-Т» - Одна из крупнейших дистрибьюторских компаний на территории Республики Таджикистан, занимающаяся оптовой
            торговлей и дистрибуцией продуктов питания, парфюмерии и косметики, средств гигиены и др. 
            <br /><br />
            С 2000 года компания ООО «КАПИТАЛ-Т» начала динамично развиваться, налаживаются новые партнерские взаимоотношения...
          </p>
        </div>

        <div>
          <h1 className="font-bold text-xl md:text-2xl">Ценности</h1>
          <p className="mt-2 text-gray-700">
            Стремление к качественному обслуживанию, укрепление доверия клиентов и постоянное развитие. Мы гордимся своей репутацией...
          </p>
        </div>

        <div>
          <h1 className="font-bold text-xl md:text-2xl">Цели</h1>
          <p className="mt-2 text-gray-700">
            1. Открытие РЦБ в ГБАО <br />
            2. Расширение портфеля <br />
            3. Улучшить сервис обслуживания <br /><br />
            На сегодняшний день компания «Капитал-Т» – современная, динамично развивающаяся компания с большим потенциалом...
          </p>
        </div>
      </div>

      <div className="mt-16 text-center">
        <h1 className="font-bold text-3xl md:text-4xl">Другие новости</h1>
        <hr className="w-[120px] h-[3px] text-[#FFA900] bg-[#FFA900] mx-auto mt-2" />
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[img4, img3, img4].map((img, index) => (
          <div key={index} className=" shadow rounded-2xl p-5 flex flex-col">
            <Image src={img} alt="" className="rounded-xl" />
            <h1 className="font-bold text-lg mt-4">Title</h1>
            <p className="text-gray-600 text-sm mt-2">
              Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
            </p>
            <div className="flex gap-2 items-center mt-4 text-[#FFA900] font-bold cursor-pointer">
              <h1>Подробнее</h1>
              <Image src={img2} alt="" className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
