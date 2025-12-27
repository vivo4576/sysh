
import React from 'react';

const reviews = [
  { user: "Артем", text: "Где окно? Вы сказали, что оно будет. В итоге нарисовали его мелом на стене. Дети плачут.", status: "Прочитано" },
  { user: "Марина Сергеевна", text: "Дом шатается, когда мимо проезжает велосипед. Это нормально?", status: "Доставлено" },
  { user: "Игорь", text: "Спасибо за ремонт. Теперь я знаю, как выглядит ад изнутри. Продал квартиру на следующий день.", status: "Был в сети вчера" },
  { user: "Вася", text: "Норм. Криво, зато дешево. Соседи в шоке, я в астрале.", status: "Печатает..." }
];

const Reviews: React.FC = () => {
  return (
    <div className="py-20 max-w-2xl mx-auto">
      <h2 className="text-8xl font-black uppercase mb-16 tracking-tighter -rotate-2">ЧЕ ГОТОВЯТ</h2>
      
      <div className="space-y-20">
        {reviews.map((r, i) => (
          <div 
            key={i} 
            className={`glitch-border p-6 bg-white relative max-w-lg ${i % 2 === 0 ? 'ml-0' : 'ml-auto -rotate-1'}`}
          >
            <div className="mb-4 flex items-center gap-2">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-black">
                {r.user[0]}
              </div>
              <span className="font-black uppercase">{r.user}</span>
            </div>
            <p className="text-2xl font-bold uppercase leading-tight mb-4">
              "{r.text.substring(0, r.text.length - 10)}..."
            </p>
            <div className="flex justify-between items-center opacity-30 text-xs font-bold uppercase">
              <span>12:4{i}</span>
              <span>{r.status}</span>
            </div>
            
            {i === 0 && <div className="absolute -top-6 -right-10 bg-red-600 text-white p-1 font-black uppercase text-xs rotate-12">удалить отзыв</div>}
          </div>
        ))}
      </div>
      
      <div className="mt-32 border-4 border-dashed border-black p-10 text-center opacity-40">
        <p className="text-2xl font-black uppercase">МЕСТО ДЛЯ ВАШЕГО ГНЕВА</p>
      </div>
    </div>
  );
};

export default Reviews;
