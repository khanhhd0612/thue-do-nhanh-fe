import { Button, Input } from '../common';

const amounts = [100000, 200000, 500000, 1000000];

export default function DepositForm({ value, onChange, onSubmit, error, loading = false }) {
  return (
    <div className="glass rounded-[32px] p-6 shadow-card">
      <h3 className="text-xl font-black tracking-[-0.04em]">Nạp tiền vào ví</h3>
      <div className="mt-4">
        <Input
          label="Số tiền muốn nạp"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="100000"
          inputMode="numeric"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {amounts.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => onChange(String(amount))}
            className="interactive-btn rounded-full bg-white/55 px-4 py-2 text-sm font-semibold text-ink hover:bg-white/80"
          >
            {Number(amount).toLocaleString('vi-VN')}đ
          </button>
        ))}
      </div>
      {error ? <p className="mt-3 text-sm font-medium text-red-600">{error}</p> : null}
      <Button className="mt-5 w-full" variant="primary" onClick={onSubmit} loading={loading}>
        Tạo mã QR nạp tiền
      </Button>
    </div>
  );
}
