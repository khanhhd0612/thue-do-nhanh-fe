import { Camera, UploadCloud, Sparkles, Bot } from 'lucide-react';
import { Button } from '../../components/common';

export default function AiStylingPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="glass rounded-[32px] p-6 shadow-card">
        <h1 className="text-4xl font-black tracking-[-0.06em]">AI Styling</h1>
        <p className="mt-3 text-sm leading-7 text-ink/65">Tải ảnh, thử đồ và nhận gợi ý phong cách trong giao diện glass.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { title: '1. Tải ảnh', icon: UploadCloud },
            { title: '2. Chọn outfit', icon: Camera },
            { title: '3. Nhận gợi ý', icon: Sparkles },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="rounded-[1.75rem] bg-white/45 p-4 text-center">
                <Icon className="mx-auto h-6 w-6" />
                <p className="mt-3 text-sm font-semibold">{step.title}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="primary">Upload ảnh</Button>
          <Button variant="glass">Bắt đầu thử đồ</Button>
        </div>
      </section>
      <section className="glass rounded-[32px] p-6 shadow-card">
        <div className="flex items-center gap-3">
          <Bot className="h-5 w-5" />
          <h2 className="text-xl font-bold">Chatbot preview</h2>
        </div>
        <div className="mt-4 rounded-[1.75rem] bg-white/45 p-4 text-sm leading-7 text-ink/65">
          Đây là khu vực preview chat AI. API thật sẽ được nối sau khi backend xác nhận payload.
        </div>
      </section>
    </div>
  );
}
