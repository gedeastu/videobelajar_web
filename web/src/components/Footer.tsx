import { useState } from 'react'
import { Link } from 'react-router-dom'
import logoImage from '@/assets/logo.png'
import { ChevronRight } from 'lucide-react'

type FooterSection = {
  title: string
  links: { label: string; href: string }[]
}

const footerSections: FooterSection[] = [
  {
    title: 'Kategori',
    links: [
      { label: 'Digital & Teknologi', href: '/category/digital-teknologi' },
      { label: 'Pemasaran', href: '/category/pemasaran' },
      { label: 'Manajemen Bisnis', href: '/category/manajemen-bisnis' },
      { label: 'Pengembangan Diri', href: '/category/pengembangan-diri' },
      { label: 'Desain', href: '/category/desain' },
    ],
  },
  {
    title: 'Perusahaan',
    links: [
      { label: 'Tentang Kami', href: '/about' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Kebijakan Privasi', href: '/privacy' },
      { label: 'Ketentuan Layanan', href: '/terms' },
      { label: 'Bantuan', href: '/help' },
    ],
  },
  {
    title: 'Komunitas',
    links: [
      { label: 'Tips Sukses', href: '/tips' },
      { label: 'Blog', href: '/blog' },
    ],
  },
]

/* ─── Accordion item (mobile only) ─── */
const AccordionItem = ({ section }: { section: FooterSection }) => {
  const [open, setOpen] = useState(false)

  return (
    <div className="last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="font-poppins text-base font-bold text-[#222325]">
          {section.title}
        </span>
        <ChevronRight
          className={`size-5 text-[#222325] transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
        />
      </button>

      {open && (
        <ul className="flex flex-col gap-3 pb-4 pl-1">
          {section.links.map((link) => (
            <li key={link.label}>
              <Link
                to={link.href}
                className="font-dmsans text-sm text-[#333333AD] transition-colors hover:text-[#222325]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ─── Social icon circle ─── */
const SocialIcon = ({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0000002A] text-[#222325] transition-colors hover:border-[#222325] hover:text-black"
  >
    {children}
  </a>
)

/* ─── Footer ─── */
const Footer = () => {
  return (
    <footer className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-5 pt-5 pb-8 md:px-30 md:max-w-full md:pt-16 md:pb-10">

        {/* ══ Top: Logo + Info + Links ══ */}
        <div className="flex flex-col gap-2 lg:flex-row lg:justify-between lg:gap-16">

          {/* ── Left column: logo, desc, address, phone ── */}
          <div className="flex flex-col gap-3 lg:max-w-xs">
            <img src={logoImage} alt="videobelajar logo" className="w-40 lg:w-44" />
            <p className="font-opensans text-sm font-bold leading-snug text-[#222325]">
              Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
            </p>
            <p className="font-dmsans text-sm text-[14px] text-[#333333AD]">
              Jl. Usman Effendi No. 50 Lowokwaru, Malang
            </p>
            <p className="font-dmsans text-sm text-[#333333AD]">
              +62-877-7123-1234
            </p>
          </div>

          {/* ── Right: Accordion on mobile / Columns on desktop ── */}

          {/* Mobile accordion */}
          <div className="flex flex-col lg:hidden">
            {footerSections.map((section) => (
              <AccordionItem key={section.title} section={section} />
            ))}
          </div>

          {/* Desktop columns */}
          <div className="hidden lg:flex lg:gap-16">
            {footerSections.map((section) => (
              <div key={section.title} className="min-w-35">
                <h3 className="mb-4 font-poppins text-sm font-bold text-[#222325]">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="font-dmsans text-sm text-[#333333AD] transition-colors hover:text-[#222325]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ══ Divider ══ */}
        <div className="mb-5 h-px w-full bg-[#0000001A]" />

        {/* ══ Bottom: Social + Copyright ══ */}
        <div className="flex flex-col-reverse items-start gap-6 lg:flex-row lg:items-center lg:justify-between">

          {/* Copyright */}
          <p className="font-dmsans text-[16px] text-[#333333AD]">
            @2023 Gerobak Sayur All Rights Reserved.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <SocialIcon href="https://linkedin.com" label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </SocialIcon>

            <SocialIcon href="https://facebook.com" label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </SocialIcon>

            <SocialIcon href="https://instagram.com" label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </SocialIcon>

            <SocialIcon href="https://twitter.com" label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
