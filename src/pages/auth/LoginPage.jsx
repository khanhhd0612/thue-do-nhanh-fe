import { useLocation, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Button, Input } from '../../components/common';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = 'Email không được để trống';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Email không hợp lệ';
    if (!form.password) nextErrors.password = 'Mật khẩu không được để trống';
    else if (form.password.length < 6) nextErrors.password = 'Mật khẩu tối thiểu 6 ký tự';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    try {
      await login(form);
      toast.success('Đăng nhập thành công');
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch {
      toast.error('Đăng nhập thất bại. Vui lòng thử lại.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink/45">Login</p>
        <h1 className="mt-2 text-3xl font-black tracking-[-0.06em]">Đăng nhập SoftRent</h1>
      </div>
      <Input label="Email" type="email" placeholder="you@softrent.vn" leftIcon={<Mail className="h-4 w-4" />} value={form.email} onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))} error={errors.email} />
      <Input label="Mật khẩu" type="password" placeholder="••••••••" leftIcon={<Lock className="h-4 w-4" />} value={form.password} onChange={(e) => setForm((current) => ({ ...current, password: e.target.value }))} error={errors.password} />
      <Button type="submit" variant="primary" className="w-full" loading={isLoading} rightIcon={<ArrowRight className="h-4 w-4" />}>Đăng nhập</Button>
    </form>
  );
}
