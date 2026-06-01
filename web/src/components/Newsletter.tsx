import { useState } from 'react'
import Hero from '@/components/Hero'
import NewsletterBg from '@/assets/heroBeranda.jpg'

type NewsletterProps = {
  imageUrl?: string
}

const Newsletter = ({ imageUrl = NewsletterBg }: NewsletterProps) => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      alert(`Terima kasih! Email ${email} telah didaftarkan.`)
      setEmail('')
    }
  }

  return (
    <Hero
      imageUrl={imageUrl}
      className="w-full rounded-lg py-14 md:py-20"
    >
      {/* Inner content — centered, same pattern as beranda Hero */}
      <div className="flex h-full min-w-0 flex-col items-center justify-between gap-10 px-6 md:px-12 lg:px-20">

        {/* Text block */}
        <div className="flex flex-col items-center text-center">
          {/* Label */}
          <span className="mb-4 font-dmsans text-[18px] font-semibold tracking-[0.2em] text-white/80 uppercase">
            NEWSLETTER
          </span>

          {/* Heading */}
          <h2 className="mb-4 max-w-sm font-poppins text-[28px] font-semibold leading-tight text-white md:max-w-full md:text-[36px] lg:text-[40px]">
            Mau Belajar Lebih Banyak?
          </h2>

          {/* Description */}
          <p className="max-w-sm font-dmsans text-sm leading-relaxed text-white/80 md:text-[16px] md:max-w-125">
            Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran spesial dari program-program terbaik harisenin.com
          </p>
        </div>

        {/* Email form — white pill card at bottom */}
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-md items-center gap-0 overflow-hidden rounded-lg bg-white pr-2 pl-1 py-2 shadow-lg md:max-w-131.25"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan Emailmu"
            required
            className="min-w-0 flex-1 bg-transparent px-4 font-dmsans text-sm text-[#333] placeholder:text-[#999] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-[#F5C518] px-6 py-3 font-dmsans text-sm font-semibold text-white transition-colors hover:bg-[#e0b415] active:scale-95"
          >
            Subscribe
          </button>
        </form>

      </div>
    </Hero>
  )
}

export default Newsletter
