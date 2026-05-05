import type { HTMLAttributes, ReactNode } from 'react'
import './Hero.css'
type HeroProps = HTMLAttributes<HTMLDivElement> & {
  className?: string
  children?: ReactNode
  imageUrl?: string
}

const Hero = ({ className = '', imageUrl, children, ...props }: HeroProps) => {
  const heroStyle = imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined

  return (
    <div
      className={`hero relative overflow-hidden bg-cover bg-center bg-no-repeat ${className}`}
      style={heroStyle}
      {...props}
    >
      <div className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

export default Hero
