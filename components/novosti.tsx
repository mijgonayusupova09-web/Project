import Image from "next/image"
import img1 from "../public/image 19.png"
import img2 from "../public/Masc icon.png"
import img3 from "../public/image (6).png"
import img4 from "../public/image (7).png"
import img5 from "../public/Masc icon (1).png"

export const Novosti = () => {
  const news = [
    { img: img1, title: "Title", desc: "Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse." },
    { img: img3, title: "Title", desc: "Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse." },
    { img: img4, title: "Title", desc: "Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse." },
  ];

  return (
    <div className="w-[98%] max-w-[1200px] m-auto text-center mt-12">
      <h1 className="font-bold text-3xl sm:text-2xl">Новости</h1>
      <hr className="w-[120px] h-[3px] bg-[#FFA900] mx-auto mt-2" />

      <div className="flex flex-wrap justify-center gap-6 mt-10">
        {news.map((item, idx) => (
          <div key={idx} className="w-full sm:w-[300px] h-auto  shadow rounded-2xl p-5 text-left">
            <Image src={item.img} alt={item.title} className="w-full h-auto rounded-md" />
            <h1 className="font-bold text-xl mt-5">{item.title}</h1>
            <p className="text-[#4B5563] text-sm mt-2">{item.desc}</p>
            <div className="flex gap-3 items-center mt-4 text-[#FFA900] cursor-pointer">
              <h1>Подробнее</h1>
              <Image src={img2} alt="icon" />
            </div>
          </div>
        ))}
      </div>

      <div className="w-[180px] sm:mx-auto mt-12 flex justify-center gap-3 items-center rounded-2xl bg-[#FFA900] text-white p-3 cursor-pointer">
        <h1>Все новости</h1>
        <Image src={img5} alt="arrow" />
      </div>
    </div>
  )
}
