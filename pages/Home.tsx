
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const FlyingLetter: React.FC<{ char: string; isHovered: boolean }> = ({ char, isHovered }) => {
  const [position, setPosition] = useState({ x: 0, y: 0, r: 0, s: 1 });

  useEffect(() => {
    let interval: number;

    if (isHovered) {
      // Функция для генерации новой случайной точки полета
      const fly = () => {
        setPosition({
          x: (Math.random() - 0.5) * 1200, // Широкий разлет
          y: (Math.random() - 0.5) * 800,
          r: (Math.random() - 0.5) * 720,  // Закручиваем сильнее
          s: Math.random() * 1.5 + 0.5     // Меняем масштаб
        });
      };

      fly(); // Сразу летим
      interval = window.setInterval(fly, 3000); // И меняем курс каждые 3 секунды
    } else {
      // Возвращаемся домой
      setPosition({ x: 0, y: 0, r: 0, s: 1 });
    }

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <span
      className="inline-block select-none pointer-events-none"
      style={{
        transition: isHovered 
          ? 'transform 3.5s ease-in-out, color 0.5s ease' 
          : 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.3s ease',
        transform: `translate(${position.x}px, ${position.y}px) rotate(${position.r}deg) scale(${position.s})`,
        display: char === ' ' ? 'inline' : 'inline-block',
        color: isHovered ? '#ff0000' : 'inherit',
        zIndex: isHovered ? 100 : 1
      }}
    >
      {char}
    </span>
  );
};

const ChaoticWord = ({ text }: { text: string }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="border-4 border-black h-32 md:h-48 flex items-center justify-center cursor-none relative overflow-visible bg-white group hover:bg-black transition-colors"
    >
      <div className="text-2xl md:text-4xl font-black uppercase flex flex-wrap justify-center items-center gap-0 group-hover:text-white transition-colors relative z-10">
        {text.split('').map((char, i) => (
          <FlyingLetter key={i} char={char} isHovered={isHovered} />
        ))}
      </div>
      
      {/* Подпись "дописанная в последний момент" */}
      <div className="absolute bottom-1 right-1 text-[10px] font-bold opacity-0 group-hover:opacity-100 bg-red-600 text-white px-1 -rotate-3 z-20">
        ой оно улетает...
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center overflow-x-hidden">
      <h1 className="text-[15vw] md:text-[12vw] font-black leading-[0.85] tracking-tighter uppercase mb-4 break-words w-full">
        СУШНЯК<br />СТРОЙ
      </h1>
      <p className="text-2xl md:text-4xl font-bold uppercase mb-12 translate-x-4">
        косячим за ваши деньги
      </p>
      
      <Link 
        to="/contact" 
        className="glitch-border bg-red-600 text-white text-3xl md:text-6xl font-black uppercase px-10 py-6 hover:bg-black transition-colors jitter z-50 relative"
      >
        ЗАКАЗАТЬ КОСЯК
      </Link>
      
      <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 w-full relative z-10">
        <ChaoticWord text="БЫСТРО" />
        <ChaoticWord text="КРИВО" />
        <ChaoticWord text="ДОРОГО" />
        <ChaoticWord text="С ПЕРЕКУРАМИ" />
      </div>
      
      <div className="mt-12 text-xs font-bold uppercase opacity-40 max-w-sm">
        *буквы могут покинуть пределы вашего монитора. мы за это не платим.
      </div>
    </div>
  );
};

export default Home;
