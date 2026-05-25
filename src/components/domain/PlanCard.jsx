import { Badge, Button } from '../common';

const formatPrice = (price, period) => `${Number(price).toLocaleString('vi-VN')}đ / ${period}`;

export default function PlanCard({ plan, currentPlan, onSelect }) {
  if (!plan) return null;
  const isCurrent = currentPlan === plan.id;
  const isRecommended = plan.recommended;

  return (
    <div className={`product-card glass relative rounded-[2.25rem] p-6 shadow-card ${plan.id === 'plus' ? 'bg-ink text-white' : ''}`}>
      {isRecommended ? <Badge variant={plan.id === 'plus' ? 'mint' : 'glass'} className="absolute right-6 top-6">PHỔ BIẾN</Badge> : null}
      {isCurrent ? <Badge variant="success" className="absolute left-6 top-6">Gói hiện tại</Badge> : null}
      <div className="mt-8">
        <p className={`text-xs font-bold uppercase tracking-[0.28em] ${plan.id === 'plus' ? 'text-white/55' : 'text-ink/45'}`}>{plan.name}</p>
        <p className="mt-2 text-3xl font-black tracking-[-0.06em]">{formatPrice(plan.price, plan.period)}</p>
        <p className={`mt-3 text-sm leading-7 ${plan.id === 'plus' ? 'text-white/75' : 'text-ink/65'}`}>{plan.description}</p>
        <ul className="mt-5 space-y-3">
          {plan.features?.map((feature) => (
            <li key={feature} className={`rounded-full px-4 py-3 text-sm font-medium ${plan.id === 'plus' ? 'bg-white/10 text-white' : 'bg-white/45 text-ink'}`}>
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Button variant={plan.id === 'plus' ? 'mint' : 'primary'} className="w-full" onClick={() => onSelect?.(plan)} disabled={isCurrent}>
            {isCurrent ? 'Gói hiện tại' : 'Chọn gói'}
          </Button>
        </div>
      </div>
    </div>
  );
}
