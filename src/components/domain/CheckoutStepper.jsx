const steps = ['Giỏ thuê', 'Thanh toán', 'Xác nhận'];

export default function CheckoutStepper({ currentStep = 1 }) {
  return (
    <div className="glass rounded-[2rem] p-4 shadow-card sm:p-5">
      <div className="grid gap-3 sm:grid-cols-3">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const active = currentStep === stepNumber;
          const completed = currentStep > stepNumber;
          return (
            <div key={step} className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-black transition ${
                  active ? 'bg-ink text-white shadow-card' : completed ? 'bg-mint text-ink' : 'bg-white/55 text-ink/50'
                }`}
              >
                {stepNumber}
              </div>
              <div>
                <p className={`text-sm font-semibold ${active ? 'text-ink' : 'text-ink/55'}`}>{step}</p>
                <p className="text-xs text-ink/45">{stepNumber === 1 ? 'Giỏ hàng' : stepNumber === 2 ? 'Xác thực & thanh toán' : 'Hoàn tất'}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
