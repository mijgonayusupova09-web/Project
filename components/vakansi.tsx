import Image from 'next/image'
import img1 from '../public/Frame 1261154862.png'
import img2 from "../public/Masc icon.png"
import img5 from "../public/Masc icon (1).png"

export const Vakansi = () => {
  const jobs = [
    {
      title: "Торговый представитель",
      desc: "Супервайзер отдела продаж, Душанбе и РРП1. Компания: Мы — развивающийся производитель туалетного и хозяйственного мыла",
      exp: "Опыт от 1 года"
    },
    {
      title: "Торговый представитель",
      desc: "Супервайзер отдела продаж, Душанбе и РРП1. Компания: Мы — развивающийся производитель туалетного и хозяйственного мыла",
      exp: "Опыт от 1 года"
    },
    {
      title: "Торговый представитель",
      desc: "Супервайзер отдела продаж, Душанбе и РРП1. Компания: Мы — развивающийся производитель туалетного и хозяйственного мыла",
      exp: "Опыт от 1 года"
    }
  ];

  return (
    <div className="w-[98%] max-w-[1200px] m-auto mt-16">
      <h1 className="font-bold text-3xl sm:text-2xl text-center">Вакансии</h1>
      <hr className="w-[120px] h-[3px] bg-[#FFA900] mx-auto mt-2" />

      <div className="flex flex-wrap justify-center gap-6 mt-10">
        {jobs.map((job, idx) => (
          <div key={idx} className="w-full sm:w-[300px] rounded-xl h-auto bg-[#edecec7c] p-4 shadow mt-8">
            <div className="flex justify-between items-center">
              <span className="text-white bg-black px-2 py-1 text-xs rounded">{job.exp}</span>
              <Image src={img1} alt="" />
            </div>
            <h1 className="font-bold mt-3">{job.title}</h1>
            <p className="text-[11px] mt-2">{job.desc}</p>
            <div className="flex gap-3 items-center mt-4 text-[#FFA900] cursor-pointer">
              <h1>Подробнее</h1>
              <Image src={img2} alt="" />
            </div>
          </div>
        ))}
      </div>

      <div className="w-[180px] sm:mx-auto mt-12 flex justify-center gap-3 items-center rounded-2xl bg-[#FFA900] text-white p-3 cursor-pointer">
        <h1>Все новости</h1>
        <Image src={img5} alt="" />
      </div>
    </div>
  )
}
