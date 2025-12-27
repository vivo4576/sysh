
import React, { useState } from 'react';

const services = [
  { id: 1, title: "КРИВЫЕ СТЕНЫ", desc: "Сделаем так, что у вас будет кружиться голова. Бесплатный эффект аттракциона в каждой комнате." },
  { id: 2, title: "ДЫРЯВАЯ КРЫША", desc: "Для тех, кто любит смотреть на звезды и не боится легкого дождя. Естественная вентиляция." },
  { id: 3, title: "ТАНЦУЮЩИЙ ПОЛ", desc: "Паркет, который живет своей жизнью. Скрипит в ритме техно." },
  { id: 4, title: "ИСЧЕЗАЮЩАЯ ПРОВОДКА", desc: "Найди фазу, если сможешь. Квест на выживание для всей семьи." },
  { id: 5, title: "ОКНО В НИКУДА", desc: "Вид на кирпичную стену или в соседнюю ванную. Конфиденциальность — это не про нас." },
  { id: 6, title: "ДВЕРЬ-ЗАГАДКА", desc: "Открывается только по четвергам. Или если очень сильно пнуть." }
];

const Services: React.FC = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="py-20 relative">
      <h2 className="text-8xl font-black uppercase mb-16 tracking-tighter">ЧТО УМЕЕМ</h2>
      
      <div className="flex flex-col border-t-4 border-black">
        {services.map((s) => (
          <div 
            key={s.id}
            onMouseEnter={() => setActive(s.id)}
            onMouseLeave={() => setActive(null)}
            className="group border-b-4 border-black p-6 flex items-center justify-between cursor-help jitter relative z-10 bg-white"
          >
            <span className="text-4xl md:text-6xl font-black uppercase group-hover:text-red-600 transition-colors">
              {s.title}
            </span>
            <span className="text-2xl font-black hidden md:block">➔</span>
          </div>
        ))}
      </div>

      {active && (
        <div className="fixed top-1/2 right-10 transform -translate-y-1/2 w-80 bg-black text-white p-8 z-50 pointer-events-none glitch-border border-red-600">
          <p className="text-xl font-bold uppercase leading-tight">
            {services.find(s => s.id === active)?.desc}
          </p>
        </div>
      )}

      <div className="mt-20 text-right">
        <p className="text-lg font-bold italic opacity-40">другое не умеем, даже не просите</p>
      </div>
    </div>
  );
};

export default Services;
