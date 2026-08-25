'use client'

import Marquee from 'react-fast-marquee'
import { useGetBannersQuery } from '@/redux/features/banners/bannerApi'

export function TestimonialMarquee() {
  const { data: banners = [] } = useGetBannersQuery()

  if (banners.length === 0) return null

  return (
  <div className="sticky top-0 left-0 right-0 z-50 w-full bg-[color:var(--primary)] h-14 flex items-center">
  <Marquee
    gradient={false}
    speed={50}
    pauseOnHover
    className="overflow-hidden"
  >
    <div className="flex gap-12 pr-12">
      {banners.map((banner) => (
        <div
          key={banner._id}
          className="whitespace-nowrap font-serif text-lg italic text-white"
        >
          &ldquo;{banner.message}&rdquo;{banner.author ? ` — ${banner.author}` : ''}
        </div>
      ))}
    </div>
  </Marquee>
</div>
  )
}
