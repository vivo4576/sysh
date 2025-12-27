
import React from 'react';

const works = [
  { id: 1, title: "НУ ПОЧТИ", img: "https://picsum.photos/seed/build1/800/800" },
  { id: 2, title: "ПЕРЕДЕЛЫВАТЬ НЕ СТАЛИ", img: "https://picsum.photos/seed/build2/801/800" },
  { id: 3, title: "СОЙДЕТ", img: "https://picsum.photos/seed/build3/800/801" },
  { id: 4, title: "ГЛАВНОЕ — ДУША", img: "https://picsum.photos/seed/build4/802/800" },
  { id: 5, title: "А КТО ПРОВЕРИТ?", img: "https://picsum.photos/seed/build5/800/802" },
  { id: 6, title: "ЗАКАЗЧИК ПРИВЫК", img: "https://picsum.photos/seed/build6/803/800" },
  { id: 7, title: "ДЕРЖИТСЯ НА СКОТЧЕ", img: "https://picsum.photos/seed/build7/800/803" },
  { id: 8, title: "ТАК И ЗАДУМАНО", img: "https://picsum.photos/seed/build8/804/800" },
  { id: 9, title: "ЭТО АРТ-ОБЪЕКТ", img: "https://picsum.photos/seed/build9/800/804" },
];

const Portfolio: React.FC = () => {
  return (
    <div className="py-20">
      <h2 className="text-8xl font-black uppercase mb-16 tracking-tighter">НАШИ ГРЕХИ</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-4 border-black">
        {works.map((w) => (
          <div key={w.id} className="group relative aspect-square border-4 border-black overflow-hidden bg-black">
            <img 
              src={w.img} 
              alt={w.title} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-150 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-red-600/80 opacity-0 group-hover:opacity-100 flex items-center justify-center p-6 transition-opacity">
              <h3 className="text-white text-4xl font-black uppercase text-center leading-none">
                {w.title}
              </h3>
            </div>
            <div className="absolute bottom-4 left-4 bg-white px-2 py-1 font-bold text-xs uppercase z-10 border-2 border-black">
              фото без фильтров
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-10 max-w-md">
         <p className="text-xl font-bold uppercase underline decoration-red-600 decoration-4">
           *все объекты на фото до сих пор стоят. кажется.
         </p>
      </div>
    </div>
  );
};

export default Portfolio;
