import Link from "next/link";

const vacancies = [
    {
        title: "Торговый представитель",
        desc: "Работа с торговыми точками",
        city: "Душанбе",
        exp: "1–3 года",
    },
    {
        title: "Менеджер по продажам",
        desc: "Развитие клиентской базы",
        city: "РРП",
        exp: "2+ года",
    },
    {
        title: "Менеджер по продажам",
        desc: "Развитие клиентской базы",
        city: "РРП",
        exp: "2+ года",
    },
];

export default function Vakansi2Page() {
    const filtered = vacancies;

    return (
        <div className="w-[95%] max-w-[1200px] mx-auto mt-30 px-2 sm:px-4">
            
            <h1 className="font-bold text-3xl sm:text-2xl text-center">
                Супервайзер
            </h1>
            <hr className="w-[120px] text-[#FFA900] h-[3px] bg-[#FFA900] mx-auto mt-[20px]" />

            <div className="mt-10 text-justify text-sm sm:text-base">
                <p>Супервайзер отдела продаж</p>
                <p>Полный рабочий день</p>
                <br />

                <h1 className="font-bold text-3xl sm:text-2xl">О компании:</h1>
                <br />

                <p>
                    • Мы — развивающийся производитель туалетного и хозяйственного мыла, а также <br />
                    стирального порошка. Наша цель — предоставлять клиентам высококачественную <br />
                    продукцию, которая делает их жизнь комфортнее и чище. Присоединяйтесь к нашей <br />
                    команде и внесите свой вклад в успех компании! <br />
                    <br />
                    Мы ищем энергичного и целеустремленного руководителя! Присоединяйтесь к нашей <br />
                    команде и достигайте новых высот вместе с нами, если вы обладаете следующими <br />
                    качествами:
                    <br />
                    <br />
                    • Лидерские навыки и умение мотивировать команду. <br />
                    <br />
                    • Стратегическое мышление и аналитические навыки. <br />
                    <br />
                    • Ответственность и организованность. <br />
                    <br />
                    • Способность быстро принимать решения и решать проблемы. <br />
                    <br />
                    • Ориентация на результат и клиентский сервис. <br />
                    <br />
                    • Целеустремленность и нацеленность на результат. <br />
                    <br />
                    • Готовность работать в условиях высокой конкуренции. <br />
                </p>

                <br />
                <h1 className="font-bold text-3xl sm:text-2xl">Мы ожидаем от кандидата:</h1>
                <br />

                <p>
                    • Опыт работы в должности супервайзера или руководителя отдела продаж от 2 лет. <br />
                    <br />
                    • Успешный опыт управления командой и достижения высоких результатов в продажах. <br />
                    <br />
                    • Знание рынка Душанбе и РРП и понимание специфики работы на высококонкурентном <br />
                    рынке. <br />
                    <br />
                    • Отличные коммуникативные и переговорные навыки. <br />
                    <br />
                    • Умение анализировать данные и разрабатывать стратегии для увеличения продаж. <br />
                    <br />
                    • Готовность к интенсивной работе и решению сложных задач. <br />
                </p>

                <br />
                <h1 className="font-bold text-3xl sm:text-2xl">Важно:</h1>
                <br />

                <p>
                    Работа на данной позиции требует высокой целеустремленности и готовности к работе в <br />
                    условиях высокой конкуренции. Мы ищем людей, нацеленных на результат и готовых к <br />
                    вызовам.
                </p>

                <br />
                <h1 className="font-bold text-3xl sm:text-2xl">Основные обязанности:</h1>
                <br />

                <p>
                    • Руководство и координация работы команды торговых представителей <br />
                    <br />
                    • Постановка целей и задач <br />
                    <br />
                    • Управление командой <br />
                    <br />
                    • Разработка стратегий продаж <br />
                    <br />
                    • Переговоры с клиентами <br />
                    <br />
                    • Анализ продаж <br />
                </p>

                <br />
                <h1 className="font-bold text-3xl sm:text-2xl">Мы предлагаем:</h1>
                <br />

                <p>
                    • Зарплату и бонусы выше средней <br />
                    <br />
                    • Карьерный рост <br />
                    <br />
                    • Компенсация транспорта и связи <br />
                    <br />
                    <h1 className="font-bold text-3xl sm:text-2xl text-center">
                        Мы ищем людей, нацеленных на результат
                    </h1>
                </p>
            </div>

            <br />
            <br />

            <h1 className="font-bold text-3xl sm:text-2xl text-center">
                Другие вакансии
            </h1>
            <hr className="w-[120px] text-[#FFA900] h-[3px] bg-[#FFA900] mx-auto mt-[20px]" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
                {filtered.map((v, i) => (
                    <div key={i} className=" rounded-xl shadow p-6">
                        <div className="flex justify-between text-sm text-gray-500 mb-2">
                            <span>{v.exp}</span>
                            <span>{v.city}</span>
                        </div>

                        <h3 className="font-bold text-lg">{v.title}</h3>
                        <p className="text-sm text-gray-600 mt-2">{v.desc}</p>

                        <div className="flex gap-3 mt-4 flex-wrap">
                            <Link
                                href="/vakansi2"
                                className="bg-orange-400 text-white px-4 py-2 rounded-full text-sm"
                            >
                                Подробнее
                            </Link>

                            <button className="border border-orange-400 text-orange-400 px-4 py-2 rounded-full text-sm">
                                Подать заявку
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
