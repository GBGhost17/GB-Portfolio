import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Mail, KeyRound, ShieldCheck, Loader2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';
import {
  ChatMessage,
  getStoredRemaining,
  sendPortfolioQuestion,
  unlockChatWithCode,
} from '@/services/chatService';

const QUICK_PROMPTS = {
  vi: [
    'Định hướng và lý tưởng nghề nghiệp của Bảo là gì?',
    'Kiến trúc hệ thống nổi bật của dự án QuizForge?',
    'Kinh nghiệm làm việc với Backend & Hệ thống của Bảo?',
  ],
  en: [
    "What is Bao's engineering philosophy and career goal?",
    'Explain the system architecture behind QuizForge.',
    'What is his backend & systems engineering experience?',
  ],
};

export const PortfolioChatWidget: React.FC = () => {
  const { lang } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [remaining, setRemaining] = useState<number>(() => getStoredRemaining());
  const [showUnlockInput, setShowUnlockInput] = useState(false);
  const [unlockCode, setUnlockCode] = useState('');
  const [unlockStatus, setUnlockStatus] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'model',
      timestamp: Date.now(),
      text:
        lang === 'vi'
          ? 'Xin chào. Tôi là trợ lý AI đại diện cho Phạm Gia Bảo (GBGhost). Bạn có thể đặt tối đa 5 câu hỏi về hồ sơ năng lực, dự án kỹ thuật hoặc định hướng nghề nghiệp của Bảo.'
          : 'Hello. I am the AI career assistant for Pham Gia Bao (GBGhost). You may ask up to 5 questions regarding his engineering profile, projects, or career direction.',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (questionText?: string) => {
    const query = (questionText ?? input).trim();
    if (!query || loading || remaining <= 0) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!questionText) setInput('');
    setLoading(true);

    try {
      const result = await sendPortfolioQuestion(query, messages);
      setRemaining(result.remaining);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'model',
          text: result.reply,
          timestamp: Date.now(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'model',
          text: err instanceof Error ? err.message : 'Đã xảy ra lỗi kết nối.',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!unlockCode.trim()) return;
    const res = await unlockChatWithCode(unlockCode.trim());
    setUnlockStatus(res.message);
    if (res.success) {
      setRemaining(getStoredRemaining());
      setUnlockCode('');
      setTimeout(() => {
        setShowUnlockInput(false);
        setUnlockStatus(null);
      }, 1500);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Chat Panel */}
      {isOpen && (
        <div className="mb-3 flex h-[480px] w-[350px] flex-col overflow-hidden rounded-2xl border border-border-strong bg-bg-card shadow-2xl sm:w-[390px]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border-subtle bg-bg-secondary px-4 py-3">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent-emerald" />
                <span className="font-mono text-xs font-semibold text-text-primary">
                  GBGhost Career Assistant
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[11px] text-text-muted">
                {lang === 'vi' ? `Lượt hỏi còn lại: ${remaining}/5` : `Questions left: ${remaining}/5`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-bg-primary hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-accent-emerald font-medium text-zinc-950'
                      : 'border border-border-subtle bg-bg-secondary text-text-primary'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-accent-emerald" />
                <span>{lang === 'vi' ? 'Đang tra cứu hồ sơ...' : 'Querying profile...'}</span>
              </div>
            )}

            {/* Quick Suggested Prompts when user hasn't asked yet */}
            {messages.length === 1 && remaining > 0 && (
              <div className="space-y-1.5 pt-2">
                <p className="font-mono text-[11px] text-text-muted">
                  {lang === 'vi' ? 'Câu hỏi gợi ý:' : 'Suggested questions:'}
                </p>
                {QUICK_PROMPTS[lang].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="block w-full rounded-lg border border-border-subtle bg-bg-primary/60 px-3 py-2 text-left text-xs text-text-secondary transition-colors hover:border-accent-emerald hover:text-accent-emerald"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input or Limit Reached State */}
          <div className="border-t border-border-subtle bg-bg-secondary p-3">
            {remaining > 0 ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  maxLength={300}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    lang === 'vi'
                      ? 'Hỏi về dự án, kỹ năng, định hướng...'
                      : 'Ask about projects, skills, career...'
                  }
                  className="flex-1 rounded-lg border border-border-subtle bg-bg-primary px-3 py-2 text-xs text-text-primary placeholder-text-muted focus:border-accent-emerald focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="rounded-lg bg-accent-emerald p-2 text-zinc-950 transition-opacity disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE_DATA.contact.email}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent-emerald px-3 py-2 font-semibold text-zinc-950 transition-all hover:brightness-110"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{lang === 'vi' ? 'Liên hệ qua Email' : 'Contact via Email'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowUnlockInput((prev) => !prev)}
                    title="Recruiter VIP Access Code"
                    className="rounded-lg border border-border-subtle bg-bg-primary p-2 text-text-muted hover:border-accent-cyan hover:text-accent-cyan"
                  >
                    <KeyRound className="h-4 w-4" />
                  </button>
                </div>

                {showUnlockInput && (
                  <form onSubmit={handleUnlock} className="flex items-center gap-1.5 pt-1">
                    <input
                      type="password"
                      value={unlockCode}
                      onChange={(e) => setUnlockCode(e.target.value)}
                      placeholder={lang === 'vi' ? 'Nhập mã nhà tuyển dụng...' : 'Enter VIP code...'}
                      className="flex-1 rounded border border-border-subtle bg-bg-primary px-2.5 py-1.5 text-xs text-text-primary focus:border-accent-cyan focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded bg-accent-cyan px-2.5 py-1.5 font-mono text-xs font-semibold text-zinc-950"
                    >
                      OK
                    </button>
                  </form>
                )}

                {unlockStatus && (
                  <p className="font-mono text-[11px] text-accent-cyan">{unlockStatus}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-auto flex items-center gap-2 rounded-full border border-accent-emerald/50 bg-bg-secondary px-4 py-3 font-mono text-xs font-semibold text-accent-emerald shadow-lg transition-all hover:border-accent-emerald hover:bg-accent-emerald hover:text-zinc-950"
      >
        <MessageSquare className="h-4 w-4" />
        <span>{lang === 'vi' ? `Hỏi AI (${remaining}/5)` : `Ask AI (${remaining}/5)`}</span>
      </button>
    </div>
  );
};