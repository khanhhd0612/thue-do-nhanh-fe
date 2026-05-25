export default function PolicyAccordion() {
  const items = [
    {
      title: 'Giao hàng và hoàn trả',
      content: 'SoftRent hỗ trợ giao nhận và hoàn trả theo khu vực. Chi tiết backend sẽ xác nhận ở bước tích hợp sau.',
    },
    {
      title: 'Vệ sinh sản phẩm',
      content: 'Mỗi sản phẩm được xử lý vệ sinh trước khi giao tới khách hàng theo chuẩn SoftRent.',
    },
    {
      title: 'Chính sách cọc',
      content: 'Tiền cọc hoàn trả được ghi nhận sau khi đối soát đơn thuê và kiểm tra tình trạng sản phẩm.',
    },
    {
      title: 'Hư hỏng / bồi thường',
      content: 'Nếu sản phẩm bị hư hỏng vượt mức hao mòn bình thường, hệ thống sẽ tính phí bồi thường theo chính sách.',
    },
  ];

  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <details key={item.title} className="glass rounded-[1.75rem] border border-white/50 p-4 shadow-glass">
          <summary className="cursor-pointer list-none text-sm font-bold outline-none">{item.title}</summary>
          <p className="mt-3 text-sm leading-7 text-ink/65">{item.content}</p>
        </details>
      ))}
    </div>
  );
}
