import { useState } from 'react'
import { ChevronDown, FileText, Play, Award, Globe, ClipboardCheck, FlaskConical, CheckCircle2 } from 'lucide-react'
import Cover01 from '@/assets/cover_01.png'

/* ───────────────────── Payment Option Data ───────────────────── */

type PaymentOption = { id: string; label: string; color: string; abbr: string }

const BANK_OPTIONS: PaymentOption[] = [
  { id: 'bca', label: 'Bank BCA', color: '#003D79', abbr: 'BCA' },
  { id: 'bni', label: 'Bank BNI', color: '#E86E1A', abbr: 'BNI' },
  { id: 'bri', label: 'Bank BRI', color: '#003B7B', abbr: 'BRI' },
  { id: 'mandiri', label: 'Bank Mandiri', color: '#003876', abbr: 'MDR' },
]

const EWALLET_OPTIONS: PaymentOption[] = [
  { id: 'dana', label: 'Dana', color: '#108EE9', abbr: 'D' },
  { id: 'ovo', label: 'OVO', color: '#4C2A86', abbr: 'O' },
  { id: 'linkaja', label: 'LinkAja', color: '#E72129', abbr: 'LA' },
  { id: 'shopeepay', label: 'Shopee Pay', color: '#EE4D2D', abbr: 'S' },
]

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

/* ───────────────────── Payment Section (collapsible) ───────────────────── */

const PaymentSection = ({
  title,
  options,
  selectedId,
  onSelect,
  defaultOpen = false,
  children,
}: {
  title: string
  options?: PaymentOption[]
  selectedId?: string
  onSelect?: (id: string) => void
  defaultOpen?: boolean
  children?: React.ReactNode
}) => {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-lg border border-[#0000001A] bg-[#FAFAFA] px-4 py-3 font-dmsans text-[14px] font-semibold text-[#222325] transition-colors hover:bg-[#f0f0f0]"
      >
        {title}
        <ChevronDown
          size={18}
          className={`text-[#333333AD] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && options && (
        <div className="flex flex-col">
          {options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect?.(opt.id)}
              className="flex items-center gap-3 border-b border-[#0000000A] px-4 py-3.5 transition-colors hover:bg-[#3ECF4C]/5"
            >
              <div
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[9px] font-bold text-white md:h-8 md:w-8 md:text-[10px]"
                style={{ backgroundColor: opt.color }}
              >
                {opt.abbr}
              </div>
              <span className="flex-1 text-left font-dmsans text-[13px] text-[#222325] md:text-[14px]">
                {opt.label}
              </span>
              {selectedId === opt.id && (
                <CheckCircle2 size={20} className="shrink-0 text-[#3ECF4C]" />
              )}
            </button>
          ))}
        </div>
      )}

      {open && children && <div className="px-4 py-3.5">{children}</div>}
    </div>
  )
}

/* ───────────────────── Course Sidebar Card ───────────────────── */

const CourseSidebar = () => (
  <div className="overflow-hidden rounded-xl border border-[#0000001A] bg-white">
    <img src={Cover01} alt="Course cover" className="hidden h-48 w-full object-cover md:block" />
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

const UbahMetodePage = () => {
  const [selectedPayment, setSelectedPayment] = useState('')

  return (
    <main className="min-h-screen bg-[#FFFDF3]">

      {/* ── Step indicator bar ── */}
      <div className="border-b border-[#0000001A] bg-white px-5 py-3 md:px-10">
        <StepIndicator />
      </div>

      {/* ── Content ── */}
      <div className="px-5 py-6 md:flex md:gap-8 md:px-10 md:py-10">

        {/* ── Left column ── */}
        <div className="min-w-0 flex-1">

          {/* ── Mobile: Course card at top ── */}
          <div className="mb-6 md:hidden">
            <CourseSidebar />
          </div>

          {/* ── Ringkasan Belanja ── */}
          <div className="mb-6 rounded-xl border border-[#0000001A] bg-white p-5 md:p-6">
            <h2 className="mb-4 font-poppins text-[18px] font-bold text-[#222325] md:text-[20px]">
              Ringkasan Belanja
            </h2>

            <div className="flex flex-col gap-3">
              {/* Total Harga */}
              <div className="flex items-center justify-between">
                <span className="font-dmsans text-[13px] text-[#333333AD] md:text-[14px]">
                  Total Harga (3 barang)
                </span>
                <span className="font-dmsans text-[14px] font-medium text-[#222325]">Rp 767.500</span>
              </div>

              {/* Ongkos Kirim */}
              <div className="flex items-center justify-between">
                <span className="font-dmsans text-[13px] text-[#333333AD] md:text-[14px]">Ongkos Kirim</span>
                <span className="font-dmsans text-[14px] font-medium text-[#222325]">Rp 7.000</span>
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-[#0000001A]" />

              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="font-poppins text-[15px] font-bold text-[#222325]">Total Pembayaran</span>
                <span className="font-poppins text-[18px] font-bold text-[#3ECF4C] md:text-[20px]">Rp 774.500</span>
              </div>
            </div>
          </div>

          {/* ── Ubah Metode Pembayaran ── */}
          <div className="rounded-xl border border-[#0000001A] bg-white p-5 md:p-6">
            <h2 className="mb-5 font-poppins text-[18px] font-bold text-[#222325] md:text-[20px]">
              Ubah Metode Pembayaran
            </h2>

            <div className="flex flex-col gap-4">
              {/* Transfer Bank */}
              <PaymentSection
                title="Transfer Bank"
                options={BANK_OPTIONS}
                selectedId={selectedPayment}
                onSelect={setSelectedPayment}
              />

              {/* E-Wallet */}
              <PaymentSection
                title="E-Wallet"
                options={EWALLET_OPTIONS}
                selectedId={selectedPayment}
                onSelect={setSelectedPayment}
              />

              {/* Kartu Kredit/Debit */}
              <PaymentSection title="Kartu Kredit/Debit">
                <div className="flex items-center gap-3">
                  {/* Mastercard */}
                  <div className="flex h-8 w-12 items-center justify-center rounded border border-[#0000001A]">
                    <div className="flex">
                      <div className="h-5 w-5 rounded-full bg-[#EB001B] opacity-80" />
                      <div className="-ml-2 h-5 w-5 rounded-full bg-[#F79E1B] opacity-80" />
                    </div>
                  </div>
                  {/* VISA */}
                  <div className="flex h-8 w-12 items-center justify-center rounded border border-[#0000001A]">
                    <span className="font-poppins text-[11px] font-bold italic text-[#1A1F71]">VISA</span>
                  </div>
                  {/* JCB */}
                  <div className="flex h-8 w-12 items-center justify-center rounded border border-[#0000001A]">
                    <span className="font-poppins text-[9px] font-bold text-[#0E4C96]">JCB</span>
                  </div>
                </div>
              </PaymentSection>
            </div>

            {/* Bayar Sekarang button */}
            <button className="mt-6 w-full rounded-lg bg-[#3ECF4C] py-3.5 font-dmsans text-[15px] font-semibold text-white transition-colors hover:bg-[#35b842] active:scale-[0.98]">
              Bayar Sekarang
            </button>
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

export default UbahMetodePage
