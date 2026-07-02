import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Bot, User, Zap } from 'lucide-react';
import { DaySchedule } from '../types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface AICoachProps {
  scheduleContext: DaySchedule[];
}

export function AICoach({ scheduleContext }: AICoachProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "I'm your PaceOS AI Coach. How's the body feeling today? Need any adjustments to your schedule?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, scheduleContext }),
      });

      if (!res.ok) throw new Error('Failed to get response');
      const data = await res.json();

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: data.reply }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Let's focus on recovery and try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card flex flex-col h-[600px]">
      <div className="p-4 border-b border-glass-border flex items-center gap-3">
        <div className="w-10 h-10 bg-brand-500/10 rounded-xl flex items-center justify-center shrink-0">
          <Zap className="w-6 h-6 text-brand-500" />
        </div>
        <div>
          <h2 className="font-display font-medium text-white">Elite AI Coach</h2>
          <p className="text-xs text-brand-500 font-mono">Online • Ready for analysis</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-pace-700' : 'bg-brand-500/20 text-brand-500'
            }`}>
              {msg.role === 'user' ? <User className="w-4 h-4 text-gray-300" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={`p-3 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-pace-700 text-white rounded-tr-none' 
                : 'glass-panel text-gray-200 rounded-tl-none'
            }`}>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 max-w-[85%]">
             <div className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-500 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
             </div>
             <div className="glass-panel p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
               <Loader2 className="w-4 h-4 animate-spin text-brand-500" />
               <span className="text-sm text-gray-400">Analyzing metrics...</span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-glass-border">
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="E.g., I have shin pain today, how should I adjust?"
            className="w-full bg-pace-900/50 border border-glass-border rounded-xl py-3 pl-4 pr-12 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-500 transition-colors"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-brand-500 hover:bg-brand-600 text-brand-900 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
