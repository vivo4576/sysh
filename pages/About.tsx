
import React, { useEffect, useState } from 'react';

const blocks = [
  "Мы не лучшие.",
  "Мы даже не хорошие.",
  "Мы стараемся.",
  "Иногда.",
  "Обычно после обеда.",
  "В 2012 году мы случайно построили сарай без единого гвоздя.",
  "Он упал через неделю.",
  "Заказчик сказал: «Оригинально».",
  "С тех пор это наше кредо.",
  "Мы берем деньги за процесс.",
  "Результат — это бонус.",
  "Приятный, но редкий.",
  "В нашей команде 3 человека.",
  "Санёк (главный по кривым стенам).",
  "Михалыч (профессионально вздыхает).",
  "И Виталик (он просто есть).",
  "Мы не используем уровни.",
  "Уровни ограничивают свободу мысли.",
  "Стена должна дышать.",
  "И наклоняться к солнцу.",
  "Как подсолнух."
];

const About: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const scrollPercent = (scrolled / (docHeight - windowHeight));
      const newCount = Math.max(1, Math.floor(scrollPercent * blocks.length * 1.5));
      setVisibleCount(newCount);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="py-20 max-w-4xl mx-auto space-y-12">
      <h2 className="text-7xl font-black uppercase mb-20 bg-black text-white inline-block px-4">КТО МЫ</h2>
      
      {blocks.map((text, i) => (
        <div 
          key={i}
          className={`transition-all duration-300 transform ${i < visibleCount ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          style={{ 
            marginLeft: `${(i % 5) * 20}px`,
            fontSize: `${Math.max(1.5, 4 - (i * 0.1))}rem`,
            lineHeight: '1',
            fontWeight: 900,
            textTransform: 'uppercase'
          }}
        >
          {text}
        </div>
      ))}
      
      <div className="pt-40 text-center">
        <span className="text-sm font-bold border-2 border-black p-2 italic">конец простыни</span>
      </div>
    </div>
  );
};

export default About;
