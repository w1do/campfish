import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, User, Sparkles, X, MessageSquare } from 'lucide-react';

const AiAssistant: React.FC = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Привет! Я твой рыболовный ассистент Campfish. Подсказать что-то по этому региону или снастям?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Имитация ответа AI
    setTimeout(() => {
      let aiResponse = 'Это отличный вопрос! Тюменская область славится своими щуками. Рекомендую попробовать ловлю на воблеры в утренние часы.';
      
      if (input.toLowerCase().includes('снаст')) {
        aiResponse = 'Для этого региона сейчас лучше всего подойдет фидер или спиннинг среднего строя. Не забудьте взять плетенку потолще!';
      } else if (input.toLowerCase().includes('где')) {
        aiResponse = 'Посмотрите карту выше — там отмечены лучшие точки. Озеро Большое Царево сейчас особенно популярно.';
      }

      setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 flex flex-col h-[500px] shadow-xl">
      {/* Header */}
      <div className="p-5 bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center">
            <Bot className="text-white" size={24} />
          </div>
          <div>
            <h3 className="text-white font-bold leading-tight">AI Ассистент</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-orange-100 text-[10px] font-bold uppercase tracking-wider">Online</span>
            </div>
          </div>
        </div>
        <Sparkles className="text-orange-200/50" size={20} />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar bg-slate-50/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-orange-500 text-white rounded-tr-none shadow-lg shadow-orange-500/20' 
                : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none shadow-sm'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 p-4 rounded-xl rounded-tl-none shadow-sm">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-200">
        <div className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Задайте вопрос..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-4 pr-12 text-slate-900 text-sm focus:outline-none focus:border-orange-500 transition-all placeholder:text-slate-400"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="absolute right-2 top-1.5 w-9 h-9 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-lg flex items-center justify-center transition-all shadow-lg shadow-orange-500/10"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiAssistant;
