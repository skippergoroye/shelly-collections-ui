'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/features/cart/cartSlice';
import SubmitButton from '@/components/shared/SubmitButton';
import ToastNotification from '@/components/shared/ToastNotification';

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  images: string;
  sizes?: string[];
  stock?: number;
}

export function ProductCard({ id, name, category, price, images, sizes = [], stock }: ProductCardProps) {
  const dispatch = useDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>(sizes[0] ?? 'M');
  const isOutOfStock = stock !== undefined && stock <= 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    try {
      setIsAdding(true);
      dispatch(
        addToCart({
          id: `${id}-${selectedSize}`,
          productId: id,
          name: `${name} (Size ${selectedSize})`,
          price,
          quantity: 1,
          images,
          category,
          rating: 0,
        }),
      );
      ToastNotification({
        title: `${name} (Size ${selectedSize}) added!`,
        description: 'Item has been added to your cart.',
        type: 'success',
      });
    } catch {
      ToastNotification({
        title: 'Error',
        description: 'Failed to add item to cart.',
        type: 'error',
      });
    } finally {
      setTimeout(() => setIsAdding(false), 1000);
    }
  };

  return (
    <div className="bg-white border border-gray-300 overflow-hidden flex flex-col justify-between h-full">
      <Link href={`/products/${id}`}>
        <div className="cursor-pointer">
          <div className="relative w-full aspect-square bg-[#faf8ff] overflow-hidden group">
            {images ? (
              <Image
                src={images}
                alt={name}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300 p-2 bg-[#faf8ff]"
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400 text-xs">No image</span>
              </div>
            )}

            {isOutOfStock && (
              <div className="absolute inset-x-0 bottom-0 bg-white/80 py-3 flex items-center justify-center">
                <span className="text-gold-600 text-sm font-extrabold tracking-wide uppercase">
                  Out of Stock
                </span>
              </div>
            )}
          </div>

          <div className="p-5 flex flex-col">
            <p className="text-xs font-bold tracking-wider text-gray-500 uppercase">{category}</p>
            <h3 className="mt-3 text-lg font-bold text-gray-900 leading-tight">{name}</h3>
            <span className="mt-2 text-sm font-semibold text-gold-600">
              ₦{Math.round(price).toLocaleString()}
            </span>
          </div>
        </div>
      </Link>

      <div className="px-5 pb-5 flex flex-col gap-4">
        <div>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">
            Size
          </span>
          <div className="flex flex-wrap gap-1">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                disabled={isOutOfStock}
                onClick={() => setSelectedSize(size)}
                className={`w-8 h-8 text-[11px] font-bold transition-all border flex items-center justify-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${
                  selectedSize === size
                    ? 'bg-gold-600 text-white border-gold-600'
                    : 'border-gray-200 text-gray-700 bg-white hover:border-gray-400'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <SubmitButton
          type="button"
          clickFn={handleAddToCart}
          isLoading={isAdding}
          disabled={isOutOfStock}
          className="w-full px-4 py-5.5 bg-primary text-sm font-semibold text-white transition-colors duration-200"
        >
          {isOutOfStock ? 'Out of Stock' : isAdding ? 'Added to Cart' : 'Add to Cart'}
        </SubmitButton>
      </div>
    </div>
  );
}
