
import React, { useState, useEffect } from 'react';

interface Member {
  id: string;
  name: string;
  alias: string;
  bio: string;
  hoverBio: string;
  image: string;
  isDominant?: boolean;
  color: string;
  offset: string;
}

const teamData: Member[] = [
  {
    id: 'yura-1',
    name: 'ЮРА',
    alias: '«НЕФИЛЬТРОВАННЫЙ»',
    bio: 'Стоит, смотрит на стену 40 минут. Потом говорит: «Так и должно быть». Иногда исчезает в шкафу.',
    hoverBio: '«Если всё развалилось — значит, красиво»',
    image: 'https://i.postimg.cc/qqgDmPyX/Hes-sitting-in-2k-202512261704.jpg',
    isDominant: false,
    color: 'bg-red-600',
    offset: '-mt-4 md:ml-4'
  },
  {
    id: 'pivo',
    name: 'ИЛЬЯ',
    alias: '«20 литров Крушовицы»',
    bio: 'Приносит инструменты и пиво одновременно. Иногда превращается в кресло.',
    hoverBio: '«Ща, я только… ммм…»',
    image: 'https://i.postimg.cc/Hx6GRbx6/The-floor-is-2k-202512261817.jpg',
    color: 'bg-lime-400',
    offset: 'rotate-3 translate-x-4'
  },
  {
    id: 'ural',
    name: 'ИЛЬЯ',
    alias: '«УРАЛЬСКИЙ МАСТЕР»',
    bio: 'Спит под ванной, на потолке и в шкафу одновременно. Разговаривает с инструментами.',
    hoverBio: '«Я всё делаю, вы просто не видите»',
    image: 'https://i.postimg.cc/kGQN1vwB/Hes-standing-in-2k-202512261753.jpg',
    color: 'bg-blue-500',
    offset: '-rotate-2 -translate-y-8'
  },
  {
    id: 'stas',
    name: 'СТАС',
    alias: '«ПЕНЁК»',
    bio: 'Любит спорить with невидимым заказчиком. Может случайно построить стену из картона.',
    hoverBio: '«Вы точно уверены, что хотите это видеть?»',
    image: 'https://i.postimg.cc/Kcd5S32G/A-realistic-photo-2k-202512261652.jpg',
    color: 'bg-yellow-400',
    offset: 'translate-x-10 rotate-6'
  },
  {
    id: 'pyshka',
    name: 'ЮРА',
    alias: '«ПЫШЕЧКА»',
    bio: 'Настроение скачет как весы на стройке. Может закричать на кирпич.',
    hoverBio: '«Сегодня кирпич — мой враг»',
    image: 'https://i.postimg.cc/ydqsFTR6/The-groove-on-2k-202512261740.jpg',
    color: 'bg-pink-500',
    offset: 'md:translate-x-[-50px] rotate-[-5deg]'
  },
  {
    id: 'romka',
    name: 'РОМКА',
    alias: '«ОТ-КУТЮР»',
    bio: 'Всегда в костюме, даже на крыше. Разговаривает с бетоном как с аксессуаром.',
    hoverBio: '«Главное — образ, остальное не важно»',
    image: 'https://i.postimg.cc/ZK5d3mpb/He-is-sitting-2k-202512261853.jpg',
    color: 'bg-indigo-400',
    offset: 'rotate-1'
  },



];

const MemberCard: React.FC<{ member: Member }> = ({ member }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Рандомное исчезновение для эффекта абсурда
  useEffect(() => {
    const triggerGlitch = () => {
      if (Math.random() > 0.98) {
        setIsVisible(false);
        setTimeout(() => setIsVisible(true), 2000);
      }
    };
    const interval = setInterval(triggerGlitch, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return <div className="w-full h-64 border-4 border-dashed border-black/10 flex items-center justify-center font-black uppercase opacity-20 rotate-3">ОБЪЕКТ ПОКИНУТ</div>;

  return (
    <div 
      className={`relative p-4 transition-all duration-300 jump ${member.offset} ${member.isDominant ? 'md:col-span-2 md:row-span-2 z-50' : 'z-10'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`paint-border p-2 bg-white relative ${isHovered ? 'shadow-[10px_10px_0px_#000]' : 'shadow-none'}`}>
        <div className="aspect-[9/16] overflow-hidden mb-4 border-4 border-black bg-gray-100">
          <img 
            src={member.image} 
            alt={member.name} 
            className="w-full h-full object-cover" 
          />
        </div>
        
        <div className="space-y-1">
          <h3 className="text-4xl font-black leading-none">{member.name}</h3>
          <p className="marker text-xl text-red-600 leading-none mb-4">{member.alias}</p>
          <div className="bg-black text-white p-3 rotate-[-1deg] text-xs font-bold uppercase leading-tight min-h-[80px]">
            {isHovered ? member.hoverBio : member.bio}
          </div>
        </div>

        {/* Слайд-записка (стикер) */}
        {isHovered && (
          <div className="absolute -top-10 -right-5 bg-yellow-200 p-2 border-2 border-black rotate-12 z-50 shadow-lg">
            <p className="marker text-xs">НЕ ТРОГАТЬ!</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Team: React.FC = () => {
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsShaking(true);
      const timer = setTimeout(() => setIsShaking(false), 200);
      return () => clearTimeout(timer);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`py-20 px-4 min-h-screen transition-transform ${isShaking ? 'scroll-shake' : ''}`}>
      <div className="mb-24 relative">
        <h2 className="text-[12vw] font-black uppercase leading-[0.8] tracking-tighter mb-4">
          УЧАСТНИКИ<br />БРИГАДЫ
        </h2>
        <div className="absolute top-0 right-0 md:right-20 rotate-12 bg-lime-400 border-4 border-black p-4 md:p-8 max-w-xs glitch-border">
          <p className="marker text-xl md:text-2xl leading-none">
            "Они не выбирали эту жизнь. Гравитация выбрала их."
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-4 items-start max-w-6xl mx-auto">
        {teamData.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>

      <div className="mt-40 border-t-8 border-black pt-20 flex flex-col items-center">
        <div className="paint-border p-10 bg-red-600 text-white rotate-[-2deg] max-w-2xl text-center jitter">
          <h4 className="text-5xl font-black uppercase mb-4 italic">ВНИМАНИЕ!</h4>
          <p className="text-xl font-bold uppercase leading-none">
            Если вы увидели, что кто-то из них работает — немедленно звоните в полицию. 
            Это самозванец. Наши так не делают.
          </p>
        </div>
        
        <div className="mt-20 flex flex-wrap gap-10 justify-center opacity-30 pointer-events-none">
          <div className="text-9xl font-black rotate-45">?</div>
          <div className="text-9xl font-black -rotate-12">!</div>
          <div className="text-9xl font-black rotate-90">...</div>
          <div className="text-9xl font-black -rotate-45">0%</div>
        </div>
      </div>
    </div>
  );
};

export default Team;
