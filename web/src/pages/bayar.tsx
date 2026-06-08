import { useState, useEffect } from 'react'
import { ChevronDown, FileText, Play, Award, Globe, ClipboardCheck, FlaskConical, Copy } from 'lucide-react'
import Cover01 from '@/assets/cover_01.png'

/* ───────────────────── Step Indicator ───────────────────── */

const StepIndicator = () => {
  const steps = [
    { label: 'Pilih Metode', completed: true, active: false },
    { label: 'Bayar', completed: false, active: true },
    { label: 'Selesai', completed: false, active: false },
  ]

  return (
    <div className="flex items-center justify-center gap-0">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center">
          <div className="flex items-center gap-1.5">
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold md:h-6 md:w-6 md:text-[11px] ${
                step.completed
                  ? 'bg-[#3ECF4C] text-white'
                  : step.active
                    ? 'border-2 border-[#3ECF4C] bg-[#3ECF4C] text-white'
                    : 'border border-[#0000001A] bg-white text-[#333333AD]'
              }`}
            >
              {step.completed ? '✓' : i + 1}
            </div>
            <span
              className={`font-dmsans text-[11px] md:text-[13px] ${
                step.completed || step.active ? 'font-semibold text-[#222325]' : 'text-[#333333AD]'
              }`}
            >
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`mx-2 h-px w-8 md:mx-3 md:w-16 ${
                step.completed ? 'bg-[#3ECF4C]' : 'bg-[#0000001A]'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}

/* ───────────────────── Countdown Timer ───────────────────── */

const CountdownTimer = () => {
  const [seconds, setSeconds] = useState(3055) // ~50 min 55 sec

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0')
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')
  const secs = String(seconds % 60).padStart(2, '0')

  return (
    <div className="flex items-center justify-center gap-1 bg-gradient-to-r from-[#F6B941] to-[#F09819] px-4 py-2.5">
      <span className="font-dmsans text-[12px] text-white md:text-[14px]">
        Selesaikan pemesanan dalam
      </span>
      <div className="flex items-center gap-0.5">
        <span className="rounded bg-[#3ECF4C] px-1.5 py-0.5 font-dmsans text-[12px] font-bold text-white md:text-[14px]">
          {hrs}
        </span>
        <span className="font-bold text-white">:</span>
        <span className="rounded bg-[#3ECF4C] px-1.5 py-0.5 font-dmsans text-[12px] font-bold text-white md:text-[14px]">
          {mins}
        </span>
        <span className="font-bold text-white">:</span>
        <span className="rounded bg-[#3ECF4C] px-1.5 py-0.5 font-dmsans text-[12px] font-bold text-white md:text-[14px]">
          {secs}
        </span>
      </div>
    </div>
  )
}

/* ───────────────────── Tata Cara Accordion ───────────────────── */

type TataCaraSection = { title: string; steps: string[] }

const tataCara: TataCaraSection[] = [
  {
    title: 'ATM BCA',
    steps: [
      'Masukkan kartu ATM dan PIN BCA Anda',
      'Di menu utama, pilih "Transaksi Lainnya", Pilih "Transfer", Pilih "Ke BCA Virtual Account"',
      'Masukkan nomor Virtual Account',
      'Pastikan data Virtual Account Anda benar, kemudian masukkan angka yang perlu Anda bayarkan, kemudian pilih "Benar"',
      'Cek dan perhatikan konfirmasi pembayaran dari layar ATM, jika sudah benar pilih "Ya", atau pilih "Tidak" jika data di layar masih salah',
      'Transaksi Anda sudah selesai. Pilih "Tidak" untuk tidak melanjutkan transaksi lain',
    ],
  },
  {
    title: 'Mobile Banking BCA',
    steps: [
      'Buka Aplikasi BCA Mobile',
      'Pilih "m-BCA", kemudian pilih "m-Transfer"',
      'Pilih "BCA Virtual Account"',
      'Masukkan nomor Virtual Account, lalu pilih "OK"',
      'Klik tombol "Send" yang berada di sudut kanan atas aplikasi untuk melakukan transfer',
      'Klik "OK" untuk melanjutkan pembayaran',
      'Masukkan PIN untuk meng-otorisasi transaksi',
      'Transaksi Anda telah selesai',
    ],
  },
  {
    title: 'Internet Banking BCA',
    steps: [
      'Login ke KlikBCA Individu',
      'Pilih "Transfer", kemudian pilih "Transfer ke BCA Virtual Account"',
      'Masukkan nomor Virtual Account',
      'Pilih "Lanjutkan" untuk melanjutkan pembayaran',
      'Masukkan "RESPON KEYBCA APPLI 1" yang muncul pada Token BCA Anda, lalu klik tombol "Kirim"',
      'Pembayaran telah selesai',
    ],
  },
]

const TataCaraItem = ({ section }: { section: TataCaraSection }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-[#0000000A] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-3.5 font-dmsans text-[13px] font-semibold text-[#222325] md:text-[14px]"
      >
        {section.title}
        <ChevronDown
          size={16}
          className={`shrink-0 text-[#333333AD] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <ol className="list-decimal space-y-2 pb-4 pl-5">
          {section.steps.map((step, i) => (
            <li key={i} className="font-dmsans text-[12px] leading-relaxed text-[#333333AD] md:text-[13px]">
              {step}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

/* ───────────────────── Course Sidebar Card ───────────────────── */

const CourseSidebar = () => (
  <div className="overflow-hidden rounded-xl border border-[#0000001A] bg-white">
    <img src={Cover01} alt="Course cover" className="h-40 w-full object-cover md:h-48" />
    <div className="p-5">
      <h3 className="mb-3 font-poppins text-[15px] font-bold leading-snug text-[#222325] md:text-[16px]">
        Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product Manager.
      </h3>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="font-poppins text-[18px] font-bold text-[#FF3D1F] md:text-[20px]">Rp 250K</span>
        <span className="font-dmsans text-[13px] text-[#333333AD] line-through">Rp 500K</span>
        <span className="rounded-full bg-[#3ECF4C] px-2.5 py-0.5 font-dmsans text-[11px] font-semibold text-white">
          Diskon 50%
        </span>
      </div>
      <div className="mb-4">
        <p className="mb-2 font-dmsans text-[13px] font-semibold text-[#222325]">Kelas Ini Sudah Termasuk</p>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2 font-dmsans text-[12px] text-[#333333AD]">
            <ClipboardCheck size={14} className="shrink-0 text-[#3ECF4C]" /> Ujian Akhir
          </div>
          <div className="flex items-center gap-2 font-dmsans text-[12px] text-[#333333AD]">
            <Play size={14} className="shrink-0 text-[#3ECF4C]" /> 49 Video
          </div>
          <div className="flex items-center gap-2 font-dmsans text-[12px] text-[#333333AD]">
            <FileText size={14} className="shrink-0 text-[#3ECF4C]" /> 7 Dokumen
          </div>
          <div className="flex items-center gap-2 font-dmsans text-[12px] text-[#333333AD]">
            <Award size={14} className="shrink-0 text-[#3ECF4C]" /> Sertifikat
          </div>
          <div className="flex items-center gap-2 font-dmsans text-[12px] text-[#333333AD]">
            <FlaskConical size={14} className="shrink-0 text-[#3ECF4C]" /> Pretest
          </div>
        </div>
      </div>
      <div>
        <p className="mb-1.5 font-dmsans text-[13px] font-semibold text-[#222325]">Bahasa Pengantar</p>
        <div className="flex items-center gap-2 font-dmsans text-[12px] text-[#333333AD]">
          <Globe size={14} className="shrink-0 text-[#3ECF4C]" /> Bahasa Indonesia
        </div>
      </div>
    </div>
  </div>
)

/* ───────────────────── Page Component ───────────────────── */

const BayarPage = () => {
  const [copied, setCopied] = useState(false)
  const vaNumber = '11739 081234567890'

  const handleCopy = () => {
    navigator.clipboard.writeText(vaNumber.replace(/\s/g, ''))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-[#FFFDF3]">

      {/* ── Step indicator bar ── */}
      <div className="border-b border-[#0000001A] bg-white px-5 py-3 md:px-10">
        <StepIndicator />
      </div>

      {/* ── Countdown timer ── */}
      <CountdownTimer />

      {/* ── Content ── */}
      <div className="px-5 py-6 md:flex md:gap-8 md:px-10 md:py-10">

        {/* ── Left column ── */}
        <div className="min-w-0 flex-1">

          {/* ── Mobile: Course card at top ── */}
          <div className="mb-6 md:hidden">
            <CourseSidebar />
          </div>

          {/* ── Metode Pembayaran (selected) ── */}
          <div className="mb-6 rounded-xl border border-[#0000001A] bg-white p-5 md:p-6">
            <h2 className="mb-4 font-poppins text-[18px] font-bold text-[#222325] md:text-[20px]">
              Metode Pembayaran
            </h2>

            {/* Selected bank card */}
            <div className="flex flex-col items-center gap-3 rounded-lg border border-[#0000001A] bg-[#FAFAFA] px-6 py-5">
              {/* BCA logo */}
              <div className="flex h-10 w-16 items-center justify-center rounded-md bg-[#003D79] md:h-12 md:w-20">
                <span className="font-poppins text-[14px] font-bold text-white md:text-[16px]">BCA</span>
              </div>
              <p className="font-dmsans text-[13px] text-[#222325] md:text-[14px]">
                Bayar Melalui Virtual Account BCA
              </p>
              <div className="flex items-center gap-2">
                <span className="font-dmsans text-[14px] font-semibold tracking-wide text-[#222325] md:text-[16px]">
                  {vaNumber}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-1 font-dmsans text-[13px] font-semibold text-[#F6B941] transition-colors hover:text-[#e5a830]"
                >
                  <Copy size={14} />
                  {copied ? 'Tersalin!' : 'Salin'}
                </button>
              </div>
            </div>
          </div>

          {/* ── Ringkasan Pesanan ── */}
          <div className="mb-6 rounded-xl border border-[#0000001A] bg-white p-5 md:p-6">
            <h2 className="mb-4 font-poppins text-[18px] font-bold text-[#222325] md:text-[20px]">
              Ringkasan Pesanan
            </h2>

            <div className="flex flex-col gap-3">
              {/* Course line item */}
              <div className="flex items-start justify-between gap-4">
                <p className="min-w-0 flex-1 font-dmsans text-[13px] text-[#333333AD] md:text-[14px]">
                  Video Learning: Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product Manager.
                </p>
                <span className="shrink-0 font-dmsans text-[14px] font-medium text-[#222325]">Rp 767.500</span>
              </div>

              {/* Admin fee */}
              <div className="flex items-center justify-between">
                <span className="font-dmsans text-[13px] text-[#333333AD] md:text-[14px]">Biaya Admin</span>
                <span className="font-dmsans text-[14px] font-medium text-[#222325]">Rp 7.000</span>
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-[#0000001A]" />

              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="font-poppins text-[15px] font-bold text-[#222325]">Total Pembayaran</span>
                <span className="font-poppins text-[18px] font-bold text-[#3ECF4C] md:text-[20px]">Rp 774.500</span>
              </div>

              {/* Action buttons */}
              <div className="mt-2 flex flex-col gap-3 md:flex-row">
                <button className="flex-1 rounded-lg border-2 border-[#3ECF4C] py-3 font-dmsans text-[14px] font-semibold text-[#3ECF4C] transition-colors hover:bg-[#3ECF4C]/5 active:scale-[0.98]">
                  Ganti Metode Pembayaran
                </button>
                <button className="flex-1 rounded-lg bg-[#3ECF4C] py-3 font-dmsans text-[14px] font-semibold text-white transition-colors hover:bg-[#35b842] active:scale-[0.98]">
                  Bayar Sekarang
                </button>
              </div>
            </div>
          </div>

          {/* ── Tata Cara Pembayaran ── */}
          <div className="rounded-xl border border-[#0000001A] bg-white p-5 md:p-6">
            <h2 className="mb-3 font-poppins text-[18px] font-bold text-[#222325] md:text-[20px]">
              Tata Cara Pembayaran
            </h2>
            <div className="flex flex-col">
              {tataCara.map((section, i) => (
                <TataCaraItem key={i} section={section} />
              ))}
            </div>
          </div>

        </div>

        {/* ── Right sidebar (desktop only) ── */}
        <aside className="hidden md:block md:w-72 md:shrink-0">
          <div className="sticky top-6">
            <CourseSidebar />
          </div>
        </aside>

      </div>
    </main>
  )
}

export default BayarPage
