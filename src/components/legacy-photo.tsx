import Image from 'next/image'
import dimensions from '@/lib/legacy-image-sizes.json'

export function LegacyPhoto({ src, alt = '', className, sizes = '(max-width: 760px) 100vw, 50vw' }: {
  src: string
  alt?: string
  className?: string
  sizes?: string
}) {
  const size = dimensions[src as keyof typeof dimensions]
  return <Image src={src} alt={alt} width={size.width} height={size.height} className={className} sizes={sizes} />
}
