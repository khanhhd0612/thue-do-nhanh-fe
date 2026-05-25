import { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { Modal, Button } from '../common';

export default function ProductGallery({ images = [], title = '' }) {
  const [activeImage, setActiveImage] = useState(images[0] || '');
  const [isOpen, setIsOpen] = useState(false);

  const displayImages = useMemo(() => images.slice(0, 4), [images]);

  if (!displayImages.length) {
    return <div className="glass rounded-[32px] p-10 text-center shadow-card">Không có ảnh sản phẩm.</div>;
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
        <button type="button" onClick={() => { setActiveImage(displayImages[0]); setIsOpen(true); }} className="group relative overflow-hidden rounded-[28px] md:row-span-2">
          <img src={displayImages[0]} alt={title} className="h-[420px] w-full object-cover transition duration-500 group-hover:scale-105 md:h-full" />
          <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-ink shadow-card">
            <Maximize2 className="h-4 w-4" />
          </span>
        </button>
        <div className="grid grid-cols-2 gap-4">
          {displayImages.slice(1).map((image) => (
            <button key={image} type="button" onClick={() => { setActiveImage(image); setIsOpen(true); }} className="group relative overflow-hidden rounded-[28px]">
              <img src={image} alt={title} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex gap-3 overflow-x-auto pb-1 md:hidden">
        {displayImages.map((image) => (
          <button key={image} type="button" onClick={() => { setActiveImage(image); setIsOpen(true); }} className="h-24 w-24 shrink-0 overflow-hidden rounded-[22px]">
            <img src={image} alt={title} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={title} size="xl">
        <div className="overflow-hidden rounded-[24px]">
          <img src={activeImage} alt={title} className="max-h-[75vh] w-full object-cover" />
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="glass" onClick={() => setIsOpen(false)}>Đóng</Button>
        </div>
      </Modal>
    </>
  );
}
