import React, { useEffect, useState } from 'react';
import { MapPin, Fish, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Region {
  id: string;
  data: {
    id: string;
    title: string;
    pointsCount: number;
    mainFish: string[];
    image: string;
  };
}

interface Props {
  regions: Region[];
}

export default function RegionSelector({ regions }: Props) {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('selectedRegion');
    if (saved) {
      setSelectedRegion(saved);
    } else {
      setSelectedRegion('tyumen');
      localStorage.setItem('selectedRegion', 'tyumen');
    }
  }, []);

  const handleSelect = (id: string, e?: React.MouseEvent) => {
    setSelectedRegion(id);
    localStorage.setItem('selectedRegion', id);
    
    // Если это клик по кнопке "Смотреть все места", переходим на страницу региона
    if (e && (e.target as HTMLElement).closest('.watch-places-btn')) {
      window.location.href = `/${id}`;
      return;
    }

    // Генерируем пользовательское событие для мгновенного обновления без перезагрузки на главной
    window.dispatchEvent(new CustomEvent('regionChanged'));
  };

  return (
    <section className="py-12 bg-white">
      <div className="container-custom">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Выберите регион</h2>
          <p className="text-slate-600">Показываем места и отчеты по выбранной области</p>
        </div>

        <div className="relative group/swiper">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation={{
              nextEl: '.region-next',
              prevEl: '.region-prev',
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pb-12"
          >
            {regions.map((region) => (
              <SwiperSlide key={region.data.id}>
                <div
                  onClick={() => handleSelect(region.data.id)}
                  className={`group cursor-pointer rounded-2xl p-6 border-2 transition-all overflow-hidden relative flex flex-col justify-between min-h-[220px] h-full ${
                    selectedRegion === region.data.id
                      ? 'border-orange-500 bg-orange-50/30'
                      : 'border-slate-100 hover:border-orange-200 bg-slate-50/50'
                  }`}
                >
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                        {region.data.title}
                      </h3>
                      {selectedRegion === region.data.id && (
                        <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          Выбрано
                        </span>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin size={18} className="text-orange-500" />
                        <span className="text-sm font-medium">Точек лова: {region.data.pointsCount}</span>
                      </div>
                      <div className="flex items-start gap-2 text-slate-600">
                        <Fish size={18} className="text-orange-500 mt-0.5" />
                        <div>
                          <span className="text-sm font-medium block">Популярная рыба:</span>
                          <span className="text-xs text-slate-500">
                            {region.data.mainFish.join(', ')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-6">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelect(region.data.id, e);
                      }}
                      className="watch-places-btn w-full py-3 px-4 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-900 flex items-center justify-center gap-2 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all group/btn"
                    >
                      Смотреть все места
                      <ArrowRight size={16} className="text-orange-500 group-hover/btn:text-white transition-colors" />
                    </button>
                  </div>
                  
                  {/* Декоративный элемент фона */}
                  <div className="absolute -bottom-4 -right-4 text-slate-200/20 group-hover:text-orange-500/5 transition-colors">
                    <MapPin size={120} />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="region-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-slate-600 hover:text-orange-500 transition-all opacity-0 group-hover/swiper:opacity-100 disabled:opacity-0">
            <ArrowRight size={20} className="rotate-180" />
          </button>
          <button className="region-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-slate-600 hover:text-orange-500 transition-all opacity-0 group-hover/swiper:opacity-100 disabled:opacity-0">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
