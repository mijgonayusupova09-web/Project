import Image from "next/image";
import img1 from "../public/Group 2.png";

export const Carta = () => {
  return (
    <div className="w-[98%] mt-[600px] sm:mt-[40px] mx-auto text-center">
      <h1 className="font-bold text-4xl sm:text-3xl xs:text-2xl">Карта покрытия</h1>
      <hr className="w-[120px] h-[3px] text-[#FFA900] bg-[#FFA900] mx-auto mt-2" />

      <div className="flex flex-wrap justify-between items-center mt-8 gap-8">
        <div className="flex-1 min-w-[250px]">
          {[["2170 АКБ","2110 АКБ"], ["5860 АКБ","6700 АКБ"], ["220 АКБ","360 АКБ"]].map((pair, i) => (
            <div key={i} className="flex flex-wrap gap-10 mt-20 sm:mt-12 xs:mt-8 justify-start sm:justify-start xs:justify-center">
              {pair.map((num, j) => (
                <div key={j} className="flex flex-col items-start xs:items-center">
                  <h1 className="font-bold text-xl sm:text-lg xs:text-base">{num}</h1>
                  {j === 0 && i !== 2 && (
                    <hr className="w-[60px] h-[2px] bg-[#FFA900] mt-2 mx-auto" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="flex-1 min-w-[250px]">
          <Image src={img1} alt="" className="w-full h-auto" />
        </div>
      </div>
    </div>
  );
};
