import Image from "next/image"
import img1 from "../public/Frame 1261154819.png"
import img2 from "../public/Frame 1261154823.png"
import img3 from "../public/Frame 1261154822.png"
import img4 from "../public/Frame 1261154821.png"
import img5 from "../public/image 16.png"

export const Parametri = () => {
  return (
    <div className="w-[98%] max-w-[1200px] text-center bg-[#111827] rounded-[10px] m-auto p-6 sm:p-4">
      <h1 className="font-bold text-white text-3xl sm:text-2xl">Партнеры и клиенты</h1>
      <hr className="w-[120px] h-[3px] bg-[#FFA900] mx-auto mt-2" />
      <p className="text-[#D1D5DB] pt-4 text-base sm:text-sm">
        В нашем портфеле всемирно известные бренды, продукция, которых <br />
        продвигаются на нашем рынке. Основные категории товаров: <br />
        продукты питания и гигиенические средства.
      </p>
      <div className="flex flex-wrap justify-center gap-6 mt-8">
        {[img1, img2, img3, img4, img5].map((img, idx) => (
          <div key={idx} className="flex-1 min-w-[120px] max-w-[180px]">
            <Image className="mx-auto" src={img} alt={`partner-${idx}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
