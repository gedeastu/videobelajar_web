import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import CardMaterial from '@/components/CardMaterial'

import Avatar01 from '@/assets/avatar_01.png'
import Avatar02 from '@/assets/avatar_02.png'
import Avatar03 from '@/assets/avatar_03.png'
import Avatar04 from '@/assets/avatar_04.png'
import Avatar05 from '@/assets/avatar_05.png'
import Avatar06 from '@/assets/avatar_06.png'
import Avatar07 from '@/assets/avatar_07.png'
import Avatar08 from '@/assets/avatar_08.png'
import Avatar09 from '@/assets/avatar_09.png'
import Cover01 from '@/assets/cover_01.png'
import Cover02 from '@/assets/cover_02.png'
import Cover03 from '@/assets/cover_03.png'
import Cover04 from '@/assets/cover_04.png'
import Cover05 from '@/assets/cover_05.png'
import Cover06 from '@/assets/cover_06.png'
import Cover07 from '@/assets/cover_07.png'
import Cover08 from '@/assets/cover_08.png'
import Cover09 from '@/assets/cover_09.png'

/* ───────────────────── Data ───────────────────── */

type CourseItem = {
  id: number
  title: string
  desc: string
  category: string
  profile: { name: string; profession: string; profileImg: string; cover: string }
  price: string
  priceValue: number
  originalPrice?: string
  jumlahReviewers: number
  rating: number
  durationHours: number
}

const allCourses: CourseItem[] = [
  { id: 1, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'pemasaran', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar01, cover: Cover01 }, price: 'Rp 300K', priceValue: 300, jumlahReviewers: 86, rating: 3.5, durationHours: 3 },
  { id: 2, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'digital', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar02, cover: Cover02 }, price: 'Rp 100K', priceValue: 100, originalPrice: 'Rp 200K', jumlahReviewers: 86, rating: 3.5, durationHours: 5 },
  { id: 3, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'pengembangan', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar03, cover: Cover03 }, price: 'Rp 300K', priceValue: 300, jumlahReviewers: 86, rating: 3.5, durationHours: 6 },
  { id: 4, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'bisnis', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar04, cover: Cover04 }, price: 'Rp 300K', priceValue: 300, jumlahReviewers: 86, rating: 3.5, durationHours: 2 },
  { id: 5, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'pemasaran', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar05, cover: Cover05 }, price: 'Rp 100K', priceValue: 100, originalPrice: 'Rp 200K', jumlahReviewers: 86, rating: 4.0, durationHours: 9 },
  { id: 6, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'digital', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar06, cover: Cover06 }, price: 'Rp 300K', priceValue: 300, jumlahReviewers: 86, rating: 3.5, durationHours: 4 },
  { id: 7, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'pengembangan', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar07, cover: Cover07 }, price: 'Rp 300K', priceValue: 300, jumlahReviewers: 86, rating: 3.0, durationHours: 7 },
  { id: 8, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'bisnis', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar08, cover: Cover08 }, price: 'Rp 300K', priceValue: 300, jumlahReviewers: 86, rating: 3.5, durationHours: 1 },
  { id: 9, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'pemasaran', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar09, cover: Cover09 }, price: 'Rp 300K', priceValue: 300, jumlahReviewers: 86, rating: 5.0, durationHours: 10 },
  /* Duplicate set for pagination demo */
  { id: 10, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'digital', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar01, cover: Cover01 }, price: 'Rp 300K', priceValue: 300, jumlahReviewers: 86, rating: 3.5, durationHours: 3 },
  { id: 11, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'pengembangan', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar02, cover: Cover02 }, price: 'Rp 100K', priceValue: 100, originalPrice: 'Rp 200K', jumlahReviewers: 86, rating: 3.5, durationHours: 5 },
  { id: 12, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', category: 'bisnis', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar03, cover: Cover03 }, price: 'Rp 300K', priceValue: 300, jumlahReviewers: 86, rating: 4.5, durationHours: 8 },
]

const BIDANG_STUDI = [
  { id: 'pemasaran', label: 'Pemasaran' },
  { id: 'digital', label: 'Digital & Teknologi' },
  { id: 'pengembangan', label: 'Pengembangan Diri' },
  { id: 'bisnis', label: 'Bisnis Manajemen' },
]

const HARGA_OPTIONS = [
  { id: 'pemasaran', label: 'Pemasaran' },
  { id: 'digital', label: 'Digital & Teknologi' },
  { id: 'pengembangan', label: 'Pengembangan Diri' },
  { id: 'bisnis', label: 'Bisnis Manajemen' },
]

const DURASI_OPTIONS = [
  { id: 'under4', label: 'Kurang dari 4 Jam' },
  { id: '4to8', label: '4 – 8 Jam' },
  { id: 'over8', label: 'Lebih dari 8 Jam' },
]

const SORT_OPTIONS = [
  { id: 'harga-rendah', label: 'Harga Rendah' },
  { id: 'harga-tinggi', label: 'Harga Tinggi' },
  { id: 'a-z', label: 'A ke Z' },
  { id: 'z-a', label: 'Z ke A' },
  { id: 'rating-tinggi', label: 'Rating Tertinggi' },
  { id: 'rating-rendah', label: 'Rating Terendah' },
]

const ITEMS_PER_PAGE = 6

/* ───────────────────── Collapsible Filter Section ───────────────────── */

const FilterSection = ({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}) => (
  <div className="border-b border-[#0000000A] pb-4">
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between py-2 font-dmsans text-[14px] font-semibold text-[#3ECF4C]"
    >
      {title}
      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
    </button>
    {isOpen && <div className="flex flex-col gap-2.5 pt-2">{children}</div>}
  </div>
)

/* ───────────────────── Page Component ───────────────────── */

const SemuaProduk = () => {
  /* Filter state */
  const [bidangStudi, setBidangStudi] = useState<Set<string>>(new Set())
  const [hargaFilter, setHargaFilter] = useState<Set<string>>(new Set())
  const [durasi, setDurasi] = useState<string>('')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('')
  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  /* Collapsible filter sections */
  const [openSections, setOpenSections] = useState({ bidang: true, harga: true, durasi: true })
  const toggleSection = (key: keyof typeof openSections) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }))

  /* Mobile filter visibility */
  const [showMobileFilter, setShowMobileFilter] = useState(true)

  /* Toggle helpers */
  const toggleBidang = (id: string) => {
    setBidangStudi((prev) => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })
    setCurrentPage(1)
  }
  const toggleHarga = (id: string) => {
    setHargaFilter((prev) => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })
    setCurrentPage(1)
  }

  const resetFilters = () => {
    setBidangStudi(new Set())
    setHargaFilter(new Set())
    setDurasi('')
    setSearch('')
    setSortBy('')
    setCurrentPage(1)
  }

  /* Filtering & sorting */
  const filteredCourses = useMemo(() => {
    let result = [...allCourses]

    if (bidangStudi.size > 0) result = result.filter((c) => bidangStudi.has(c.category))
    if (hargaFilter.size > 0) result = result.filter((c) => hargaFilter.has(c.category))
    if (durasi === 'under4') result = result.filter((c) => c.durationHours < 4)
    else if (durasi === '4to8') result = result.filter((c) => c.durationHours >= 4 && c.durationHours <= 8)
    else if (durasi === 'over8') result = result.filter((c) => c.durationHours > 8)

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (c) => c.title.toLowerCase().includes(q) || c.profile.name.toLowerCase().includes(q)
      )
    }

    if (sortBy === 'harga-rendah') result.sort((a, b) => a.priceValue - b.priceValue)
    else if (sortBy === 'harga-tinggi') result.sort((a, b) => b.priceValue - a.priceValue)
    else if (sortBy === 'a-z') result.sort((a, b) => a.title.localeCompare(b.title))
    else if (sortBy === 'z-a') result.sort((a, b) => b.title.localeCompare(a.title))
    else if (sortBy === 'rating-tinggi') result.sort((a, b) => b.rating - a.rating)
    else if (sortBy === 'rating-rendah') result.sort((a, b) => a.rating - b.rating)

    return result
  }, [bidangStudi, hargaFilter, durasi, search, sortBy])

  /* Pagination */
  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / ITEMS_PER_PAGE))
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page)
  }

  /* ── Shared filter panel JSX ── */
  const filterPanel = (
    <div className="flex flex-col gap-4">
      {/* Bidang Studi */}
      <FilterSection title="Bidang Studi" isOpen={openSections.bidang} onToggle={() => toggleSection('bidang')}>
        {BIDANG_STUDI.map((item) => (
          <label key={item.id} className="flex cursor-pointer items-center gap-2.5 font-dmsans text-[13px] text-[#222325]">
            <input
              type="checkbox"
              checked={bidangStudi.has(item.id)}
              onChange={() => toggleBidang(item.id)}
              className="h-4 w-4 rounded border-[#0000001A] accent-[#3ECF4C]"
            />
            {item.label}
          </label>
        ))}
      </FilterSection>

      {/* Harga */}
      <FilterSection title="Harga" isOpen={openSections.harga} onToggle={() => toggleSection('harga')}>
        {HARGA_OPTIONS.map((item) => (
          <label key={item.id} className="flex cursor-pointer items-center gap-2.5 font-dmsans text-[13px] text-[#222325]">
            <input
              type="checkbox"
              checked={hargaFilter.has(item.id)}
              onChange={() => toggleHarga(item.id)}
              className="h-4 w-4 rounded border-[#0000001A] accent-[#3ECF4C]"
            />
            {item.label}
          </label>
        ))}
      </FilterSection>

      {/* Durasi */}
      <FilterSection title="Durasi" isOpen={openSections.durasi} onToggle={() => toggleSection('durasi')}>
        {DURASI_OPTIONS.map((item) => (
          <label key={item.id} className="flex cursor-pointer items-center gap-2.5 font-dmsans text-[13px] text-[#222325]">
            <input
              type="radio"
              name="durasi"
              checked={durasi === item.id}
              onChange={() => { setDurasi(item.id); setCurrentPage(1) }}
              className="h-4 w-4 accent-[#3ECF4C]"
            />
            {item.label}
          </label>
        ))}
      </FilterSection>
    </div>
  )

  return (
    <main className="min-h-screen bg-[#FFFDF3] px-5 py-8 md:px-10 md:py-12">

      {/* ── Heading ── */}
      <div className="mb-6 md:mb-8">
        <h1 className="font-poppins text-[22px] font-bold text-[#222325] md:text-[32px]">
          Koleksi Video Pembelajaran Unggulan
        </h1>
        <p className="mt-1 font-dmsans text-[14px] text-[#333333AD] md:text-[16px]">
          Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
        </p>
      </div>

      {/* ═══════════ MOBILE LAYOUT ═══════════ */}
      <div className="md:hidden">

        {/* Filter toggle + Reset */}
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowMobileFilter(!showMobileFilter)}
            className="font-dmsans text-[14px] font-semibold text-[#222325]"
          >
            Filter
          </button>
          <button
            type="button"
            onClick={resetFilters}
            className="font-dmsans text-[13px] font-semibold text-[#FF3D1F]"
          >
            Reset
          </button>
        </div>

        {/* Collapsible filter panel */}
        {showMobileFilter && (
          <div className="mb-5 rounded-xl border border-[#0000001A] bg-white p-4">
            {filterPanel}
          </div>
        )}

        {/* Sort + Search row */}
        <div className="mb-5 flex items-center gap-3">
          {/* Sort dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center gap-1.5 rounded-lg border border-[#3ECF4C] bg-[#3ECF4C] px-3 py-2 font-dmsans text-[12px] font-medium text-white"
            >
              Urutkan
              <ChevronDown size={14} />
            </button>
            {showSortDropdown && (
              <div className="absolute left-0 top-full z-20 mt-1 w-44 rounded-lg border border-[#0000001A] bg-white py-1 shadow-lg">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => { setSortBy(opt.id); setShowSortDropdown(false); setCurrentPage(1) }}
                    className={`w-full px-4 py-2 text-left font-dmsans text-[13px] transition-colors hover:bg-[#3ECF4C]/10 ${sortBy === opt.id ? 'font-semibold text-[#3ECF4C]' : 'text-[#222325]'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search */}
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
              placeholder="Cari Kelas"
              className="w-full rounded-lg border border-[#0000001A] bg-white py-2 pl-3 pr-9 font-dmsans text-[13px] text-[#222325] placeholder:text-[#333333AD] focus:border-[#3ECF4C] focus:outline-none"
            />
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#333333AD]" />
          </div>
        </div>

        {/* Card list */}
        <div className="flex flex-col gap-3">
          {paginatedCourses.map((course) => (
            <CardMaterial
              key={course.id}
              imgUrl={course.profile.cover}
              titleCard={course.title}
              descriptionCard={course.desc}
              profileImg={course.profile.profileImg}
              author={course.profile.name}
              profession={course.profile.profession}
              rating={course.rating}
              jumlahReviews={course.jumlahReviewers}
              price={course.price}
            />
          ))}
        </div>

        {/* Mobile pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-1">
            <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#333333AD] disabled:opacity-30">
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={`flex h-8 w-8 items-center justify-center rounded-lg font-dmsans text-[13px] font-medium transition-colors ${page === currentPage ? 'bg-[#3ECF4C] text-white' : 'text-[#222325] hover:bg-[#3ECF4C]/10'}`}
              >
                {page}
              </button>
            ))}
            <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#333333AD] disabled:opacity-30">
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* ═══════════ DESKTOP LAYOUT (md+) ═══════════ */}
      <div className="hidden md:flex md:gap-8">

        {/* ── Left sidebar ── */}
        <aside className="w-56 shrink-0">
          <div className="flex items-center justify-between mb-4">
            <span className="font-dmsans text-[14px] font-semibold text-[#222325]">Filter</span>
            <button type="button" onClick={resetFilters} className="font-dmsans text-[13px] font-semibold text-[#FF3D1F]">
              Reset
            </button>
          </div>
          {filterPanel}
        </aside>

        {/* ── Right content ── */}
        <div className="min-w-0 flex-1">

          {/* Sort + Search bar */}
          <div className="mb-6 flex items-center gap-4">
            {/* Sort dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="flex items-center gap-1.5 rounded-lg border border-[#3ECF4C] bg-[#3ECF4C] px-4 py-2.5 font-dmsans text-[13px] font-medium text-white"
              >
                Urutkan
                <ChevronDown size={14} />
              </button>
              {showSortDropdown && (
                <div className="absolute left-0 top-full z-20 mt-1 w-48 rounded-lg border border-[#0000001A] bg-white py-1 shadow-lg">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => { setSortBy(opt.id); setShowSortDropdown(false); setCurrentPage(1) }}
                      className={`w-full px-4 py-2 text-left font-dmsans text-[13px] transition-colors hover:bg-[#3ECF4C]/10 ${sortBy === opt.id ? 'font-semibold text-[#3ECF4C]' : 'text-[#222325]'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search */}
            <div className="relative w-56">
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
                placeholder="Cari Kelas"
                className="w-full rounded-lg border border-[#0000001A] bg-white py-2.5 pl-3 pr-9 font-dmsans text-[13px] text-[#222325] placeholder:text-[#333333AD] focus:border-[#3ECF4C] focus:outline-none"
              />
              <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#333333AD]" />
            </div>
          </div>

          {/* Card grid — 2 columns */}
          <div className="grid grid-cols-2 gap-5">
            {paginatedCourses.map((course) => (
              <CardMaterial
                key={course.id}
                imgUrl={course.profile.cover}
                titleCard={course.title}
                descriptionCard={course.desc}
                profileImg={course.profile.profileImg}
                author={course.profile.name}
                profession={course.profile.profession}
                rating={course.rating}
                jumlahReviews={course.jumlahReviewers}
                price={course.price}
              />
            ))}
          </div>

          {/* Desktop pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-1.5">
              <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} className="flex h-9 w-9 items-center justify-center rounded-lg text-[#333333AD] transition-colors hover:bg-[#3ECF4C]/10 disabled:opacity-30">
                <ChevronLeft size={18} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg font-dmsans text-[14px] font-medium transition-colors ${page === currentPage ? 'bg-[#3ECF4C] text-white' : 'text-[#222325] hover:bg-[#3ECF4C]/10'}`}
                >
                  {page}
                </button>
              ))}
              <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} className="flex h-9 w-9 items-center justify-center rounded-lg text-[#333333AD] transition-colors hover:bg-[#3ECF4C]/10 disabled:opacity-30">
                <ChevronRight size={18} />
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Close sort dropdown on outside click */}
      {showSortDropdown && (
        <div className="fixed inset-0 z-10" onClick={() => setShowSortDropdown(false)} />
      )}
    </main>
  )
}

export default SemuaProduk
