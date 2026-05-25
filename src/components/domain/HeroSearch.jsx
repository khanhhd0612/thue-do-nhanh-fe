import { Camera, Search, ArrowRight } from 'lucide-react';
import { Button, Input } from '../common';

export default function HeroSearch({ value, onChange, onSubmit, onImageSearch }) {
  return (
    <form
      onSubmit={onSubmit}
      className="glass flex flex-col gap-3 rounded-full p-3 shadow-card sm:flex-row sm:items-center"
    >
      <div className="flex-1">
        <Input
          value={value}
          onChange={onChange}
          placeholder="Tìm váy, suit, áo dài, theo dịp..."
          leftIcon={<Search className="h-4 w-4" />}
          className="mb-0"
          inputClassName="text-base"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:justify-end">
        <Button type="button" variant="glass" leftIcon={<Camera className="h-4 w-4" />} onClick={onImageSearch}>
          Ảnh
        </Button>
        <Button type="submit" variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
          Tìm kiếm
        </Button>
      </div>
    </form>
  );
}
