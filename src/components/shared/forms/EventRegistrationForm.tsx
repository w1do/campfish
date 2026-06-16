import React, { useState } from 'react';
import { CheckCircle2, User, Phone, Mail } from 'lucide-react';

const EventRegistrationForm: React.FC<{
  eventTitle: string;
  onSuccess?: () => void;
}> = ({ eventTitle, onSuccess }) => {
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
          Вы зарегистрированы!
        </h3>
        <p className="text-slate-600">
          Мы отправим подтверждение и подробности на вашу почту в ближайшее
          время.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-slate-50 p-4 rounded-xl mb-6">
        <span className="text-xs text-slate-500 block mb-1">Событие:</span>
        <span className="font-bold text-slate-900">{eventTitle}</span>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">
          ФИО участника
        </label>
        <div className="relative">
          <User
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            required
            type="text"
            placeholder="Иван Иванов"
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Телефон</label>
          <div className="relative">
            <Phone
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              required
              type="tel"
              placeholder="+7 (999) 000-00-00"
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Email</label>
          <div className="relative">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              required
              type="email"
              placeholder="example@mail.ru"
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">
          Комментарий (необязательно)
        </label>
        <textarea
          rows={3}
          placeholder="Нужна ли вам помощь с транспортом или жильем?"
          className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-slate-300 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        ) : (
          <CheckCircle2 size={20} />
        )}
        <span>{loading ? 'Регистрация...' : 'Зарегистрироваться'}</span>
      </button>

      <p className="text-[10px] text-slate-400 text-center px-8">
        Нажимая кнопку, вы соглашаетесь с правилами проведения мероприятий и
        обработкой персональных данных.
      </p>
    </form>
  );
};

export default EventRegistrationForm;
