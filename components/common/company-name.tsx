import Image from 'next/image'
import Link from 'next/link'

type TextSize = 'sm' | 'md' | 'lg' | 'xl'

interface CompanyNameProps {
  size?: TextSize
}

const sizeMap: Record<TextSize, number> = {
  sm: 44,
  md: 52,
  lg: 64,
  xl: 84,
}

const CompanyName = ({ size = 'lg' }: CompanyNameProps) => {
  const px = sizeMap[size]

  return (
    <Link
      href="/"
      className="inline-flex items-center cursor-pointer select-none transition-opacity hover:opacity-80"
    >
      <h1 className='text-primary font-bold text-2xl'>Shelly Collections</h1>
    </Link>
  )
}

export default CompanyName