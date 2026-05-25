import { Bot } from 'lucide-react';

export default function ChatBubble({ message, sender = 'assistant', timestamp, isTyping = false }) {
  const isUser = sender === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[85%] rounded-[1.6rem] px-4 py-3 shadow-glass ${isUser ? 'bg-ink text-white' : 'glass text-ink'}`}>
        {!isUser ? (
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-ink/45">
            <Bot className="h-4 w-4" />
            Assistant
          </div>
        ) : null}
        <p className="text-sm leading-7">{message}</p>
        {isTyping ? (
          <div className="mt-3 flex items-center gap-1.5" aria-label="Typing">
            <span className="h-2 w-2 animate-bounce rounded-full bg-current [animation-delay:-0.2s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-current [animation-delay:-0.1s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-current" />
          </div>
        ) : null}
        {timestamp ? <p className="mt-2 text-[11px] uppercase tracking-[0.22em] opacity-55">{timestamp}</p> : null}
      </div>
    </div>
  );
}
