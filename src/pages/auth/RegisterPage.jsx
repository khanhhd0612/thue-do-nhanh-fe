import { UserPlus, Mail, Lock } from 'lucide-react';
import { Button, Input } from '../../components/common';

export default function RegisterPage() {
  return (
    <form className="space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink/45">Register</p>
        <h1 className="mt-2 text-3xl font-black tracking-[-0.06em]">Tạo tài khoản</h1>
      </div>
      <Input label="Họ tên" placeholder="Nguyen Giang vien" leftIcon={<UserPlus className="h-4 w-4" />} />
      <Input label="Email" type="email" placeholder="you@softrent.vn" leftIcon={<Mail className="h-4 w-4" />} />
      <Input label="Mật khẩu" type="password" placeholder="••••••••" leftIcon={<Lock className="h-4 w-4" />} />
      <Button type="button" variant="mint" className="w-full">Đăng ký</Button>
      <p className="text-xs leading-6 text-ink/55">TODO: nối API register khi backend xác nhận payload và endpoint chính thức.</p>
    </form>
  );
}
