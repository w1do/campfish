import React, { useState } from 'react';
import { HelpCircle, Users, FileText, ChevronRight, Hash } from 'lucide-react';
import Modal from '../shared/Modal';

interface Club {
  id: string;
  data: {
    title: string;
    description: string;
    shortDescription: string;
    image: string;
    price: number;
    membersCount: number;
    postsCount: number;
    topics: string[];
    region: string;
  };
}

interface ClubCardProps {
  club: Club;
}

const ClubCard: React.FC<ClubCardProps> = ({ club }) => {
  const { title, description, shortDescription, image, price, membersCount, postsCount, topics } = club.data;
  const [isHovered, setIsHovered] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Основная карточка */}
      <div 
        onClick={() => setIsDetailModalOpen(true)}
        className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-transparent hover:border-orange-100 h-full flex flex-col"
      >
        <div className="relative aspect-video rounded-2xl overflow-hidden mb-5">
          <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold text-orange-600 shadow-sm">
            {price} ₽/мес
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
          {title}
        </h3>
        <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-grow">
          {shortDescription}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5 text-slate-400 text-sm">
              <Users size={16} className="text-orange-400" />
              <span>{membersCount}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400 text-sm">
              <FileText size={16} className="text-orange-400" />
              <span>{postsCount}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsHelpModalOpen(true);
              }}
              className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-all"
            >
              <HelpCircle size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-orange-600 group-hover:text-white transition-all">
              <ChevronRight size={18} />
            </div>
          </div>
        </div>
      </div>

      {/* Модальное окно с деталями */}
      <Modal
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        title={title}
        trigger={<span className="sr-only">Open Details</span>}
      >
        <div className="space-y-6">
          <img src={image} alt={title} className="w-full aspect-video object-cover rounded-2xl" />
          
          <div className="flex flex-wrap gap-2">
            {topics.map((topic, i) => (
              <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium flex items-center gap-1">
                <Hash size={12} />
                {topic}
              </span>
            ))}
          </div>

          <div className="prose prose-slate max-w-none">
            <p className="text-slate-600 leading-relaxed text-lg">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold text-slate-900 mb-1">{membersCount}</div>
              <div className="text-sm text-slate-500">Участников</div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold text-slate-900 mb-1">{postsCount}</div>
              <div className="text-sm text-slate-500">Постов</div>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <a 
              href={`/clubs/${club.id}`}
              className="flex-grow bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-2xl text-center transition-all shadow-lg shadow-orange-200"
            >
              Вступить за {price} ₽/мес
            </a>
            <button 
              onClick={() => setIsDetailModalOpen(false)}
              className="bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-4 px-8 rounded-2xl transition-all"
            >
              Закрыть
            </button>
          </div>
        </div>
      </Modal>

      {/* Модальное окно справки */}
      <Modal
        open={isHelpModalOpen}
        onOpenChange={setIsHelpModalOpen}
        title="О клубах Campfish"
        trigger={<span className="sr-only">Open Help</span>}
      >
        <div className="space-y-6">
          <div className="bg-orange-50 p-8 rounded-2xl border border-orange-100">
            <HelpCircle size={40} className="text-orange-600 mb-4" />
            <h4 className="text-xl font-bold text-slate-900 mb-2">Что дает подписка?</h4>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 flex-shrink-0" />
                <span>Доступ к закрытым отчетам с точными координатами уловистых мест.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 flex-shrink-0" />
                <span>Чат с опытными рыболовами региона, которые всегда подскажут, на что клюет.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 flex-shrink-0" />
                <span>Возможность найти компанию для совместного выезда на рыбалку.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 flex-shrink-0" />
                <span>Эксклюзивные советы по технике ловли трофейных экземпляров.</span>
              </li>
            </ul>
          </div>
          <button 
            onClick={() => setIsHelpModalOpen(false)}
            className="w-full bg-slate-900 text-white font-bold py-4 px-8 rounded-2xl transition-all"
          >
            Понятно
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ClubCard;
