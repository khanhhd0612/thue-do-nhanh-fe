import { Check } from 'lucide-react';
import { PlanCard } from '../../components/domain';
import { SectionHeader } from '../../components/layout';
import { MOCK_PLANS } from '../../constants/mock.constants';

export default function MembershipPage() {
  return (
    <div className="grid gap-6">
      <SectionHeader eyebrow="Membership" title="Chọn gói thuê phù hợp" description="So sánh lợi ích giữa các cấp độ tài khoản SoftRent." />
      <div className="grid gap-5 lg:grid-cols-3">
        {MOCK_PLANS.map((plan) => <PlanCard key={plan.id} plan={plan} currentPlan="free" />)}
      </div>
      <div className="glass rounded-[32px] p-6 shadow-card">
        <h3 className="text-lg font-bold">Lợi ích nổi bật</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {['Ưu tiên sản phẩm hot', 'Giảm phí thuê', 'AI thử đồ nhanh hơn', 'Hỗ trợ VIP', 'Tích lũy điểm', 'Đề xuất cá nhân hoá'].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-[1.4rem] bg-white/45 px-4 py-3 text-sm font-medium">
              <Check className="h-4 w-4 text-emerald-600" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
