import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, Trash2, X } from 'lucide-react';
import { AIConversation } from '../types/solaterra';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  conversations: AIConversation[];
  onSendMessage: (msg: string) => Promise<void>;
  onClearHistory: () => void;
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-[#24543A]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const QUICK_PROMPTS = [
  'Bagaimana panduan perawatan Cabai?',
  'Jelaskan hasil SOLASOIL saya',
  'Jelaskan hasil SOLASEED saya',
  'Ringkasan panen dan pertumbuhan saya',
  'Cara mengatasi daun keriting pada tomat?',
];

export const SolalyDrawer: React.FC<Props> = ({
  isOpen,
  onClose,
  conversations,
  onSendMessage,
  onClearHistory,
}) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, conversations.length, loading]);

  if (!isOpen) return null;

  const handleSubmit = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;
    setErrorMsg(null);
    if (!textToSend) setInput('');
    setLoading(true);
    try {
      await onSendMessage(query);
    } catch {
      setErrorMsg('Maaf, terjadi kendala saat memproses pertanyaan Anda. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-black/40 backdrop-blur-[2px]">
      <div className="glass-drawer w-full max-w-[480px] h-full bg-[#F4F1E7] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="glass-forest bg-[#24543A] text-white px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#79A95B]/30 flex items-center justify-center">
              <Bot className="w-5 h-5 text-[#E6C77A]" />
            </div>
            <div>
              <h2 className="font-bold text-sm tracking-wide flex items-center gap-1.5">
                SOLALY <Sparkles className="w-3.5 h-3.5 text-[#E6C77A]" />
              </h2>
              <p className="text-[11px] text-white/80">AI Farming Assistant • Bahasa Indonesia</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {conversations.length > 0 && (
              <button
                onClick={onClearHistory}
                title="Hapus riwayat percakapan"
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Tutup SOLALY"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {conversations.length === 0 ? (
            <div className="glass-panel rounded-2xl p-4 border space-y-3">
              <p className="text-sm font-semibold text-[#24543A]">
                Halo! Saya SOLALY, pendamping budidaya Solanaceae Anda.
              </p>
              <p className="text-xs text-[#52685B] leading-relaxed">
                Tanyakan apa saja mengenai Cabai, Tomat, Terong, Kentang, Paprika, atau minta saya menjelaskan hasil analisis SOLASEED, SOLASOIL, dan SOLACARE Anda.
              </p>
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-semibold text-[#52685B] uppercase tracking-wider">
                  Contoh Pertanyaan:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSubmit(q)}
                      className="text-left text-xs bg-[#F4F1E7] hover:bg-[#79A95B]/20 text-[#24543A] px-3 py-1.5 rounded-xl border border-[#D8D3C4] transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            conversations.map((item) => (
              <div key={item.conversation_id} className="space-y-2.5">
                <div className="flex justify-end">
                  <div className="glass-forest max-w-[82%] bg-[#24543A] text-white rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-xs leading-relaxed shadow-sm">
                    {item.message}
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[88%] glass-panel text-[#1A2E22] rounded-2xl rounded-tl-sm px-3.5 py-3 text-xs leading-relaxed border shadow-sm whitespace-pre-line">
                    {renderFormattedText(item.response)}
                    <div className="mt-2 pt-1.5 border-t border-[#F4F1E7] flex items-center justify-between text-[10px] text-[#52685B]">
                      <span>{item.source_mode}</span>
                      <span>
                        {new Date(item.created_at).toLocaleTimeString('id-ID', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="glass-panel rounded-2xl px-4 py-3 border flex items-center gap-2 text-xs text-[#52685B]">
                <span className="w-2 h-2 rounded-full bg-[#79A95B] animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-[#79A95B] animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 rounded-full bg-[#79A95B] animate-bounce [animation-delay:300ms]" />
                <span className="ml-1">SOLALY sedang memproses...</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="bg-[#D94B45]/10 border border-[#D94B45]/30 text-[#D94B45] rounded-xl p-3 text-xs">
              {errorMsg}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="glass-compose p-3 bg-white border-t border-[#E2DDD0] flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis pertanyaan pertanian Anda..."
            className="flex-1 bg-[#F4F1E7] rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#24543A]"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-[#24543A] text-white disabled:opacity-40 hover:bg-[#1C422D] transition-colors"
            aria-label="Kirim"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
