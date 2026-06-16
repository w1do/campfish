import React, { useState } from 'react';
import Modal from './Modal';
import { Send, Users, Wallet, Anchor, Clock, Calendar, Tag } from 'lucide-react';

interface InviteModalProps {
  locationName: string;
}

const InviteModal: React.FC<InviteModalProps> = ({ locationName }) => {
  const [isOpen, setIsOpen] = useState(false);

  const tags = ['лодка', 'сапоги', 'палатка', 'мангал'];
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <Modal
      open={isOpen}
      onOpenChange={setIsOpen}
      trigger={
        <button
          className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2"
        >
          <Users size={20} /> Пригласить к поездке
        </button>
      }
      title={`Погнали на ${locationName}`}
      description="Создайте предложение для совместной поездки"
    >
      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsOpen(false); }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Users size={16} className="text-orange-500" /> Количество человек
            </label>
            <input
              type="text"
              placeholder="до 3 человек"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Wallet size={16} className="text-orange-500" /> Бюджет (на каждого)
            </label>
            <div className="relative">
              <input
                type="number"
                placeholder="3000"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all pl-10"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₽</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Anchor size={16} className="text-orange-500" /> Что есть у меня
          </label>
          <textarea
            rows={3}
            placeholder="Везу я, есть лодка моторная, внедорожник с лебедкой"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Clock size={16} className="text-orange-500" /> Время сбора
            </label>
            <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all appearance-none">
              <option>Через 5 часов</option>
              <option>Завтра утром</option>
              <option>В эти выходные</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Calendar size={16} className="text-orange-500" /> Длительность
            </label>
            <input
              type="text"
              placeholder="на 2 дня"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Tag size={16} className="text-orange-500" /> Что нужно взять
          </label>
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  selectedTags.includes(tag)
                    ? 'bg-orange-500 border-orange-500 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-orange-500'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 mt-4"
        >
          <Send size={20} /> Создать предложение
        </button>
      </form>
    </Modal>
  );
};

export default InviteModal;
