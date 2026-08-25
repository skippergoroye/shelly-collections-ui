'use client';

import { useGetProductCategoriesQuery } from '@/redux/features/cart/cartApi';

interface CategoryNavProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export function CategoryNav({ selectedCategory, onCategoryChange }: CategoryNavProps) {
  const { data: categories = [] } = useGetProductCategoriesQuery();

  return (
    <div className="flex flex-wrap items-center gap-2 mb-8">
      <button
        type="button"
        onClick={() => onCategoryChange(null)}
        className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wide rounded-full border transition-all cursor-pointer ${
          selectedCategory === null
            ? 'bg-primary text-white border-primary'
            : 'border-(--outline-variant) text-(--on-surface-variant) bg-(--surface) hover:border-(--outline)'
        }`}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wide rounded-full border transition-all cursor-pointer ${
            selectedCategory === category
              ? 'bg-primary text-white border-primary'
              : 'border-(--outline-variant) text-(--on-surface-variant) bg-(--surface) hover:border-(--outline)'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
