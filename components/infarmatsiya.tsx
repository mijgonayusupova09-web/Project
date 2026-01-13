export const Infarmatsiya = () => {
  return (
    <div className="w-[98%] mx-auto text-center">
      <h1 className="font-bold text-4xl sm:text-3xl xs:text-2xl">Инфраструктура</h1>
      <hr className="w-[120px] h-[3px] bg-[#FFA900] mx-auto mt-2" />

      <div className="flex flex-wrap justify-around mt-10 gap-8">
        <div className="text-center flex-1 min-w-[200px]">
          <svg className="mx-auto mb-2" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffee00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
            <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </svg>
          <h1 className="font-bold text-xl">15 000 кв.м</h1>
          <p className="text-[#6B7280]">площадь складов</p>
        </div>

        <div className="text-center flex-1 min-w-[200px]">
          <svg className="mx-auto mb-2" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffee00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 6v5a1 1 0 0 0 1 1h6.102a1 1 0 0 1 .712.298l.898.91a1 1 0 0 1 .288.702V17a1 1 0 0 1-1 1h-3" />
            <path d="M5 18H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h12c1.1 0 2.1.8 2.4 1.8l1.176 4.2" />
            <path d="M9 18h5" />
            <circle cx="16" cy="18" r="2" />
            <circle cx="7" cy="18" r="2" />
          </svg>
          <h1 className="font-bold text-xl">70 авто</h1>
          <p className="text-[#6B7280]">в нашем автопарке</p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-8 mt-16">
        {[
          {num: "8 000+", text: "постоянных клиентов", icon: "users"},
          {num: "5+", text: "постоянных клиентов", icon: "handshake"},
          {num: "47+", text: "охваченных городов", icon: "handshake"},
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2 min-w-[150px]">
            <svg className="mb-2" xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" stroke="#ffee00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="20" cy="20" r="18" />
            </svg>
            <h1 className="font-bold text-xl">{item.num}</h1>
            <p className="text-[#6B7280]">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
