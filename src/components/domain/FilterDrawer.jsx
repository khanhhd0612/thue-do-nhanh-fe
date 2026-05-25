import { X } from 'lucide-react';
import ProductFilters from './ProductFilters';
import { Button } from '../common';

export default function FilterDrawer({ isOpen, onClose, filters, onToggle, onClear }) {
  return (
    <div className={`fixed inset-0 z-50 lg:hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-ink/25 backdrop-blur-md transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
        role="presentation"
      />
      <div className={`absolute inset-x-0 bottom-0 max-h-[88vh] overflow-auto rounded-t-[2rem] glass p-4 shadow-float transition-transform duration-300 ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-lg font-black tracking-[-0.04em]">Bộ lọc</p>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close filters">
            <X className="h-5 w-5" />
          </Button>
        </div>
        <ProductFilters filters={filters} onToggle={onToggle} onClear={onClear} />
      </div>
    </div>
  );
}
