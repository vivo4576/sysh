
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-40 text-center animate-bounce">
        <h2 className="text-9xl font-black uppercase text-red-600">ОЙ, ВСЁ!</h2>
        <p className="text-3xl font-black uppercase mt-4">Мы вам не перезвоним. (наверное)</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-10 underline font-black uppercase"
        >
          нажать еще раз от скуки
        </button>
      </div>
    );
  }

  return (
    <div className="py-20 grid md:grid-cols-2 gap-20">
      <div>
        <h2 className="text-8xl font-black uppercase mb-8 leading-none">ДАВАЙ<br />ДЕНЬГИ</h2>
        <p className="text-2xl font-bold uppercase mb-10">
          Заполни форму, если не боишься. Мы приедем и всё испортим. 
          Гарантия до ворот.
        </p>
        
        <div className="space-y-4">
          <p className="text-xl font-black uppercase">Тел: 8 (800) 555-КОСЯК</p>
          <p className="text-xl font-black uppercase">Адрес: Где-то в гаражах, бокс №13</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="block text-sm font-black uppercase mb-2">Как тебя зовут (жертва)</label>
          <input 
            type="text" 
            required
            placeholder="Иван Иванович"
            className="w-full border-4 border-black p-4 text-2xl font-black uppercase focus:bg-red-600 focus:text-white outline-none transition-colors"
          />
        </div>
        
        <div>
          <label className="block text-sm font-black uppercase mb-2">Твой номер (чтобы спамить)</label>
          <input 
            type="tel" 
            required
            placeholder="+7 (___) ___ __ __"
            className="w-full border-4 border-black p-4 text-2xl font-black uppercase focus:bg-black focus:text-white outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-black uppercase mb-2">Что испортить?</label>
          <textarea 
            rows={4}
            placeholder="ХОЧУ КРИВУЮ ДАЧУ..."
            className="w-full border-4 border-black p-4 text-2xl font-black uppercase focus:bg-blue-600 focus:text-white outline-none transition-colors"
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full glitch-border bg-red-600 text-white p-8 text-4xl md:text-6xl font-black uppercase hover:bg-black transition-all jitter"
        >
          ДА, Я СОГЛАСЕН
        </button>
        
        <p className="text-center text-xs font-bold uppercase opacity-30">
          Нажимая кнопку, вы соглашаетесь на всё. Вообще на всё.
        </p>
      </form>
    </div>
  );
};

export default Contact;
