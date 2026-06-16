import React, { useState, useRef } from 'react';
import { Camera, Send, CheckCircle2, Mic, MapPin, Fish, Waves, Trees, Sparkles, User, Info } from 'lucide-react';
import { uploadReport } from '../../../lib/directus';

const regions = [
  'Московская область',
  'Татарстан',
  'Самарская область',
  'Курганская область',
  'Тюменская область',
  'Свердловская область',
  'Новосибирская область'
];

const locations = [
  'Иваньковское вдхр.',
  'Камское Устье',
  'Волга (Самара)',
  'Обское вдхр.',
  'Озеро Светлое',
  'Пруд Лесной'
];

const ReportForm: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'manual' | 'ai'>('manual');
  const [isRecording, setIsRecording] = useState(false);
  const [aiProcessing, setAiProcessing] = useState(false);
  const [showMoreFields, setShowMoreFields] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    region: regions[0],
    location: locations[0],
    coordinates: '',
    fish: '',
    description: '',
    tackle: '',
    lure: '',
    lureColor: '',
    shore: '',
    nearby: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await uploadReport(formData);
      setIsSubmitted(true);
      if (onSuccess) {
        setTimeout(onSuccess, 2000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAiRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      setAiProcessing(true);
      // Имитация ИИ расшифровки
      setTimeout(() => {
        setFormData({
          ...formData,
          title: 'Улов на спиннинг',
          fish: 'Щука, Окунь',
          description: 'Ловил сегодня утром. Клевало отлично на виброхвост кислотного цвета.',
          lure: 'Виброхвост',
          lureColor: 'Кислотный'
        });
        setAiProcessing(false);
        setActiveTab('manual');
      }, 3000);
    } else {
      setIsRecording(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="py-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6 animate-bounce">
          <CheckCircle2 size={40} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">
          Отчет отправлен!
        </h3>
        <p className="text-slate-600 max-w-sm mx-auto">
          Спасибо, что делитесь своим опытом. Отчет появится на сайте после
          модерации.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex p-1 bg-slate-100 rounded-2xl">
        <button
          onClick={() => setActiveTab('manual')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'manual'
              ? 'bg-white text-orange-500 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <User size={18} />
          Опубликовать самому
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'ai'
              ? 'bg-white text-orange-500 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Sparkles size={18} />
          Через ИИ
        </button>
      </div>

      {activeTab === 'ai' ? (
        <div className="py-12 flex flex-col items-center text-center space-y-6">
          <div className="relative">
            <button
              onClick={handleAiRecord}
              disabled={aiProcessing}
              className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                isRecording
                  ? 'bg-red-500 animate-pulse text-white shadow-xl shadow-red-200'
                  : aiProcessing
                  ? 'bg-slate-200 text-slate-400'
                  : 'bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-200'
              }`}
            >
              {aiProcessing ? (
                <div className="w-8 h-8 border-4 border-slate-300 border-t-orange-500 rounded-full animate-spin"></div>
              ) : (
                <Mic size={40} />
              )}
            </button>
            {isRecording && (
              <div className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] px-2 py-1 rounded-full animate-bounce">
                REC
              </div>
            )}
          </div>
          <div className="space-y-2">
            <h4 className="text-xl font-bold text-slate-900">
              {isRecording ? 'Слушаю вас...' : aiProcessing ? 'ИИ расшифровывает...' : 'Нажмите, чтобы рассказать'}
            </h4>
            <p className="text-slate-500 text-sm max-w-xs mx-auto">
              Просто расскажите где были, что поймали и на что. ИИ сам заполнит все поля.
            </p>
          </div>
          {aiProcessing && (
            <div className="w-full max-w-xs bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-orange-500 h-full animate-progress-fast"></div>
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Info size={16} className="text-orange-500" />
                Заголовок отчета
              </label>
              <input
                required
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Например: Утренняя щука на озере"
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <MapPin size={16} className="text-orange-500" />
                Регион
              </label>
              <select 
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all appearance-none"
              >
                {regions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Waves size={16} className="text-orange-500" />
                Локация
              </label>
              <select 
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all appearance-none"
              >
                {locations.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <MapPin size={16} className="text-orange-500" />
                Координаты
              </label>
              <input
                type="text"
                value={formData.coordinates}
                onChange={(e) => setFormData({ ...formData, coordinates: e.target.value })}
                placeholder="55.7558, 37.6173"
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Fish size={16} className="text-orange-500" />
              Ваш улов (через запятую)
            </label>
            <input
              type="text"
              value={formData.fish}
              onChange={(e) => setFormData({ ...formData, fish: e.target.value })}
              placeholder="Щука, Окунь, Судак"
              className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">
              Расскажите подробности
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Какую снасть использовали? На что клевало?"
              className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all resize-none"
            ></textarea>
          </div>

          {showMoreFields ? (
            <div className="space-y-6 animate-in slide-in-from-top duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">На что ловил (снасть)</label>
                  <input
                    type="text"
                    value={formData.tackle}
                    onChange={(e) => setFormData({ ...formData, tackle: e.target.value })}
                    placeholder="Спиннинг, удочка..."
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Приманка (блесна/виброхвост)</label>
                  <input
                    type="text"
                    value={formData.lure}
                    onChange={(e) => setFormData({ ...formData, lure: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Цвет приманки</label>
                  <input
                    type="text"
                    value={formData.lureColor}
                    onChange={(e) => setFormData({ ...formData, lureColor: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Какой берег / Что рядом</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.shore}
                      onChange={(e) => setFormData({ ...formData, shore: e.target.value })}
                      placeholder="Песчаный..."
                      className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                    />
                    <input
                      type="text"
                      value={formData.nearby}
                      onChange={(e) => setFormData({ ...formData, nearby: e.target.value })}
                      placeholder="Лес, камыши..."
                      className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowMoreFields(true)}
              className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 text-sm font-bold hover:border-orange-500/50 hover:text-orange-500 transition-all flex items-center justify-center gap-2"
            >
              <Info size={16} />
              Добавить детали (снасть, приманка, берег)
            </button>
          )}

          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-orange-500/50 transition-all cursor-pointer group">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-slate-50 text-slate-400 rounded-full mb-2 group-hover:text-orange-500 group-hover:bg-orange-50 transition-all">
              <Camera size={20} />
            </div>
            <div className="text-xs font-bold text-slate-900 mb-1">
              Загрузить фотографии
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-slate-300 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <Send size={20} />
            )}
            <span>{loading ? 'Отправка...' : 'Опубликовать отчет'}</span>
          </button>
        </form>
      )}
    </div>
  );
};

export default ReportForm;
