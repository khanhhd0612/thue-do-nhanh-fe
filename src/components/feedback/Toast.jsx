import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

const variants = {
  success: {
    icon: CheckCircle2,
    className: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    progress: 'bg-emerald-400',
  },
  error: {
    icon: AlertCircle,
    className: 'border-red-200 bg-red-50 text-red-800',
    progress: 'bg-red-400',
  },
  warning: {
    icon: AlertTriangle,
    className: 'border-amber-200 bg-amber-50 text-amber-800',
    progress: 'bg-amber-400',
  },
  info: {
    icon: Info,
    className: 'border-sky-200 bg-sky-50 text-sky-800',
    progress: 'bg-sky-400',
  },
};

export default function Toast({
  title,
  description,
  variant = 'info',
  onClose,
  duration = 4000,
}) {
  const config = variants[variant] || variants.info;
  const Icon = config.icon;

  return (
    <div className={`glass relative overflow-hidden rounded-[1.4rem] border px-4 py-4 shadow-float ${config.className}`}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/70">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          {title ? <p className="text-sm font-bold">{title}</p> : null}
          {description ? <p className="mt-1 text-sm leading-6 opacity-90">{description}</p> : null}
        </div>
        {onClose ? (
          <button type="button" onClick={onClose} className="rounded-full p-1 transition hover:bg-white/70" aria-label="Close toast">
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      <div
        className={`absolute inset-x-0 bottom-0 h-1 origin-left ${config.progress} animate-[toastProgress_${duration}ms_linear_forwards]`}
      />
    </div>
  );
}
