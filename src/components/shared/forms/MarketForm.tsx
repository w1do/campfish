import React, { useState } from 'react';
import { Camera, CheckCircle2, ShoppingBag } from 'lucide-react';

const MarketForm: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      if (onSuccess) {
        setTimeout(onSuccess, 2000);
      }
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="py-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">
          Объявление создано!
        </h3>
        <p className="text-slate-600">
          Ваше предложение появится на барахолке после проверки модератором.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">
          Что вы продаете?
        </label>
        <input
          required
          type="text"
          placeholder="Например: Спиннинг Shimano Catana"
          className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Цена (₽)</label>
          <input
            required
            type="number"
            placeholder="5000"
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Категория</label>
          <select className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all">
            <option>Удилища</option>
            <option>Катушки</option>
            <option>Приманки</option>
            <option>Лодки</option>
            <option>Одежда</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Город</label>
          <input
            required
            type="text"
            placeholder="Москва"
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">
            Контакт (Telegram)
          </label>
          <input
            required
            type="text"
            placeholder="@username"
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">
          Описание товара
        </label>
        <textarea
          required
          rows={4}
          placeholder="Опишите состояние, характеристики и причину продажи"
          className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all resize-none"
        ></textarea>
      </div>

      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-orange-500/50 transition-all cursor-pointer group">
        <Camera
          className="mx-auto mb-2 text-slate-400 group-hover:text-orange-500 transition-all"
          size={24}
        />
        <div className="text-sm font-bold text-slate-900">
          Фотографии товара
        </div>
        <div className="text-xs text-slate-500">До 5 штук, макс. 5МБ</div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-bold py-4 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2"
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        ) : (
          <ShoppingBag size={20} />
        )}
        <span>{loading ? 'Создание...' : 'Разместить объявление'}</span>
      </button>
    </form>
  );
};

export default MarketForm;
