'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

import SubmitButton from '@/components/shared/SubmitButton';
import { useGetProductsQuery } from '@/redux/features/cart/cartApi';

const ROTATE_INTERVAL_MS = 4500;

const Hero = () => {
  const { data: products = [] } = useGetProductsQuery(undefined);
  const slides = products.filter((p) => p.images?.[0]).slice(0, 6);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => {
      setIndex((prev) => {
        let next = prev;
        while (next === prev) next = Math.floor(Math.random() * slides.length);
        return next;
      });
    }, ROTATE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[index];

  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  return (
    <section className="w-full bg-background px-6 md:px-12 py-8 md:py-12">
      <div className="max-w-350 mx-auto flex flex-col lg:flex-row gap-5">
        {/* Main carousel banner */}
        <div className="relative flex-[2.4] min-w-0 rounded-3xl overflow-hidden bg-gold-50 dark:bg-(--surface-container) h-105 md:h-115">
          {/* Decorative color blobs */}
          <div className="absolute -left-16 -top-16 w-72 h-72 rounded-full bg-gold-200/60 blur-3xl pointer-events-none" />
          <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-gold-500/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 h-full flex flex-col md:flex-row items-center px-8 md:px-12 py-10">
            {/* Text content */}
            <div className="max-w-md space-y-5 shrink-0">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight text-(--on-surface)">
                Shop smarter.
                <br />
                Step better.
              </h1>
              <p className="text-(--on-surface-variant) text-base leading-relaxed max-w-sm">
                Discover bespoke footwear crafted with timeless elegance, from trusted artisans.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/products">
                  <SubmitButton
                    type="button"
                    className="cursor-pointer bg-primary text-(--on-primary) hover:opacity-90 h-11 px-6 gap-2 shadow-md font-semibold rounded-full"
                  >
                    Shop Now
                    <ArrowRight size={18} />
                  </SubmitButton>
                </Link>
                <Link href="/products">
                  <SubmitButton
                    type="button"
                    variant="outline"
                    className="cursor-pointer bg-transparent border-(--outline-variant) text-(--on-surface) h-11 px-6 hover:bg-(--surface-container-high) font-semibold rounded-full"
                  >
                    Explore Collections
                  </SubmitButton>
                </Link>
              </div>
            </div>

            {/* Rotating product image */}
            <div className="flex-1 h-full flex items-center justify-center min-w-0">
              {current ? (
                <img
                  key={current._id}
                  src={current.images[0]}
                  alt={current.name}
                  className="animate-hero-fade background-transparent max-h-70 md:max-h-95 w-auto object-contain mix-blend-multiply dark:mix-blend-normal"
                />
              ) : null}
            </div>
          </div>

          {/* Prev / Next controls */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 text-gray-800" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 text-gray-800" />
              </button>

              {/* Dot indicators */}
              <div className="absolute bottom-6 left-8 z-20 flex items-center gap-1.5">
                {slides.map((slide, i) => (
                  <button
                    key={slide._id}
                    type="button"
                    aria-label={`Go to slide ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === index ? 'w-6 bg-primary' : 'w-1.5 bg-(--outline-variant)'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Side banner */}
        <div className="relative flex-1 min-w-60 rounded-3xl overflow-hidden text-white p-8 flex flex-col justify-between">
          <img
            src="https://images.pexels.com/photos/5868240/pexels-photo-5868240.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Happy woman holding shopping bags"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-black/10" />

          <div className="relative z-10 space-y-2">
            <h2 className="text-2xl font-bold leading-snug">
              Styles that
              <br />
              turn heads!
            </h2>
            <p className="text-sm text-white/70">Don't miss today's top offers</p>
          </div>

          <Link href="/products" className="relative z-10">
            <SubmitButton
              type="button"
              className="cursor-pointer bg-gold-500 text-black hover:bg-gold-400 h-10 px-5 font-semibold rounded-full w-fit"
            >
              Shop Deals
            </SubmitButton>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
