import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight, Play, FileText, Clock, Award, ShoppingCart } from 'lucide-react'
import Hero from '@/components/Hero'
import CardMaterial from '@/components/CardMaterial'
import starFull from '@/assets/star_01.svg'
import starHalf from '@/assets/star_03.svg'
import starEmpty from '@/assets/star_04.svg'

import Avatar01 from '@/assets/avatar_01.png'
import Avatar02 from '@/assets/avatar_02.png'
import Avatar03 from '@/assets/avatar_03.png'
import Cover01 from '@/assets/cover_01.png'
import Cover02 from '@/assets/cover_02.png'
import Cover03 from '@/assets/cover_03.png'
import heroBeranda from '@/assets/heroBeranda.jpg'

/* ───────────────────── Star Row ───────────────────── */

const StarRow = ({ rating, size = 18 }: { rating: number; size?: number }) => {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const pos = i + 1
    if (rating >= pos) return 'full'
    if (rating >= pos - 0.5) return 'half'
    return 'empty'
  })
  return (
    <div className="flex items-center gap-0.5">
      {stars.map((type, i) => (
        <img
          key={i}
          src={type === 'full' ? starFull : type === 'half' ? starHalf : starEmpty}
          alt={type}
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  )
}

/* ───────────────────── Curriculum Data ───────────────────── */

type CurriculumItem = {
  title: string
  children?: { title: string; type: 'video' | 'file'; duration: string }[]
}

const curriculum: CurriculumItem[] = [
  {
    title: 'Introduction to Course 1: Foundations of User Experience Design',
    children: [
      { title: 'The basics of user experience design', type: 'video', duration: '12 Menit' },
      { title: 'Jobs in the field of user experience', type: 'video', duration: '15 Menit' },
      { title: 'The product development life cycle', type: 'video', duration: '10 Menit' },
    ],
  },
  {
    title: 'Universal design, inclusive design, and equity-focused design',
    children: [
      { title: 'Understanding universal design principles', type: 'video', duration: '18 Menit' },
      { title: 'Designing for accessibility', type: 'file', duration: '8 Menit' },
    ],
  },
  {
    title: 'Introduction to design sprints',
    children: [
      { title: 'What are design sprints', type: 'video', duration: '14 Menit' },
      { title: 'Planning a design sprint', type: 'video', duration: '20 Menit' },
    ],
  },
  {
    title: 'Introduction to UX research',
    children: [
      { title: 'Research methods overview', type: 'video', duration: '16 Menit' },
    ],
  },
]

/* ───────────────────── Tutor Data ───────────────────── */

const tutors = [
  {
    name: 'Gregorius Edrik Lawanto',
    role: 'Senior UI/UX at Majoo App',
    avatar: Avatar01,
    desc: 'Berpengalaman di bidang UI 6 tahun dan dan 3 tahun. Saat ini bekerja sebagai Senior Tatler Academy dan Gojek/GotoFinancial Group Indonesia. Mengajar lebih Dari 30 Penalaran. Grup Indonesia (GojekMart). Sativa kampus ternama.',
  },
  {
    name: 'Gregorius Edrik Lawanto',
    role: 'Product All-Rounder',
    avatar: Avatar02,
    desc: 'Berpengalaman di bidang UI 6 tahun dan dan 3 tahun. Saat ini bekerja sebagai Senior Tatler Academy dan Gojek/GotoFinancial Group Indonesia. Mengajar lebih Dari 30 Penalaran. Grup Indonesia (GojekMart). Sativa kampus ternama.',
  },
]

/* ───────────────────── Review Data ───────────────────── */

const reviews = [
  {
    name: 'Gregorius Edrik Lawanto',
    role: 'Master AI',
    avatar: Avatar01,
    rating: 4.5,
    text: 'Berpengalaman di bidang UI 6 tahun dan dan 3 tahun. Saat ini bekerja sebagai Senior Tatler Academy dan Gojek/GotoFinancial Group Indonesia.',
  },
  {
    name: 'Gregorius Edrik Lawanto',
    role: 'Product All-Rounder',
    avatar: Avatar02,
    rating: 4.0,
    text: 'Berpengalaman di bidang UI 6 tahun dan dan 3 tahun. Saat ini bekerja sebagai Senior Tatler Academy dan Gojek/GotoFinancial Group Indonesia.',
  },
]

/* ───────────────────── Related Courses ───────────────────── */

const relatedCourses = [
  { id: 1, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar01, cover: Cover01 }, price: 'Rp 300K', jumlahReviewers: 86, rating: 3.5 },
  { id: 2, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar02, cover: Cover02 }, price: 'Rp 300K', jumlahReviewers: 86, rating: 3.5 },
  { id: 3, title: 'Big 4 Auditor Financial Analyst', desc: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', profile: { name: 'Jenna Ortega', profession: 'Senior Accountant di Gojek', profileImg: Avatar03, cover: Cover03 }, price: 'Rp 300K', jumlahReviewers: 86, rating: 3.5 },
]

/* ───────────────────── Accordion Item ───────────────────── */

const AccordionItem = ({ item }: { item: CurriculumItem }) => {
  const [open, setOpen] = useState(false)
  const hasChildren = item.children && item.children.length > 0

  return (
    <div className="border-b border-[#0000000A]">
      <button
        type="button"
        onClick={() => hasChildren && setOpen(!open)}
        className={`flex w-full items-center justify-between gap-3 py-3 text-left font-dmsans text-[13px] md:text-[14px] ${open ? 'font-semibold text-[#3ECF4C]' : 'text-[#222325]'}`}
      >
        <span className="min-w-0 flex-1">{item.title}</span>
        {hasChildren && (
          <ChevronDown
            size={16}
            className={`shrink-0 text-[#333333AD] transition-transform ${open ? 'rotate-180' : ''}`}
          />
        )}
      </button>

      {open && item.children && (
        <div className="flex flex-col gap-2 pb-3 pl-4">
          {item.children.map((child, idx) => (
            <div key={idx} className="flex items-center justify-between gap-3">
              <span className="min-w-0 flex-1 font-dmsans text-[12px] text-[#333333AD] md:text-[13px]">
                {child.title}
              </span>
              <div className="flex shrink-0 items-center gap-2">
                <span className="flex items-center gap-1 rounded bg-[#3ECF4C]/10 px-2 py-0.5 font-dmsans text-[11px] text-[#3ECF4C]">
                  {child.type === 'video' ? <Play size={10} /> : <FileText size={10} />}
                  {child.type === 'video' ? 'Video' : 'File'}
                </span>
                <span className="font-dmsans text-[11px] text-[#333333AD]">{child.duration}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ───────────────────── Page Component ───────────────────── */

const DetailProduk = () => {
  const courseTitle = 'Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product Manager.'

  /* ── Purchase Sidebar (shared between mobile & desktop) ── */
  const purchaseSidebar = (
    <div className="flex flex-col gap-4">
      <h3 className="font-poppins text-[15px] font-bold text-[#222325] md:text-[16px]">
        {courseTitle}
      </h3>

      {/* Price */}
      <div className="flex items-center gap-2">
        <span className="font-poppins text-[22px] font-bold text-[#3ECF4C] md:text-[24px]">Rp 250K</span>
        <span className="font-dmsans text-[14px] text-[#333333AD] line-through">Rp 500K</span>
      </div>

      {/* Promo badge */}
      <p className="font-dmsans text-[12px] text-[#FF3D1F]">
        Promo spesial tahun baru, dapatkan diskon 1 hari ini!
      </p>

      {/* Buy button */}
      <button className="w-full rounded-lg bg-[#3ECF4C] py-3 font-dmsans text-[15px] font-semibold text-white transition-colors hover:bg-[#35b842] active:scale-[0.98]">
        Beli Sekarang
      </button>

      {/* Course includes */}
      <div className="flex flex-col gap-3 pt-2">
        <span className="font-dmsans text-[13px] font-semibold text-[#222325]">Kursus ini termasuk:</span>
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5 font-dmsans text-[13px] text-[#333333AD]">
            <Play size={14} className="shrink-0 text-[#3ECF4C]" />
            <span>Suara: 10 Film</span>
          </div>
          <div className="flex items-center gap-2.5 font-dmsans text-[13px] text-[#333333AD]">
            <FileText size={14} className="shrink-0 text-[#3ECF4C]" />
            <span>Video: 10 Video</span>
          </div>
          <div className="flex items-center gap-2.5 font-dmsans text-[13px] text-[#333333AD]">
            <Clock size={14} className="shrink-0 text-[#3ECF4C]" />
            <span>Durasi: 49 Jam</span>
          </div>
          <div className="flex items-center gap-2.5 font-dmsans text-[13px] text-[#333333AD]">
            <Award size={14} className="shrink-0 text-[#3ECF4C]" />
            <span>Sertifikat: Ya</span>
          </div>
        </div>
      </div>

      {/* Add to cart */}
      <button className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#3ECF4C] py-2.5 font-dmsans text-[14px] font-semibold text-[#3ECF4C] transition-colors hover:bg-[#3ECF4C]/5 active:scale-[0.98]">
        <ShoppingCart size={16} />
        Masukkan Keranjang
      </button>
    </div>
  )

  return (
    <main className="bg-[#FFFDF3]">

      {/* ── Breadcrumb ── */}
      <div className="px-5 pt-4 pb-3 md:px-10">
        <nav className="flex flex-wrap items-center gap-1 font-dmsans text-[12px] text-[#333333AD] md:text-[13px]">
          <Link to="/" className="hover:text-[#3ECF4C] transition-colors">Beranda</Link>
          <ChevronRight size={12} />
          <Link to="/semua-produk" className="hover:text-[#3ECF4C] transition-colors">Detail</Link>
          <ChevronRight size={12} />
          <span className="text-[#222325] line-clamp-1">{courseTitle}</span>
        </nav>
      </div>

      {/* ── Hero Banner ── */}
      <div className="px-5 md:px-10">
        <Hero imageUrl={heroBeranda} className="w-full rounded-xl py-10 md:py-16">
          <div className="flex h-full flex-col justify-end px-5 md:px-10">
            <h1 className="mb-3 max-w-2xl font-poppins text-[20px] font-bold leading-tight text-white md:text-[32px]">
              {courseTitle}
            </h1>
            <p className="mb-3 font-dmsans text-[13px] text-white/80 md:text-[14px]">
              Belajar bersama tutor profesional di Video Belajar
            </p>
            <div className="flex items-center gap-2">
              <StarRow rating={3.5} size={16} />
              <span className="font-dmsans text-[13px] text-white/80">3.5 (3,290)</span>
            </div>
          </div>
        </Hero>
      </div>

      {/* ── Content Area ── */}
      <div className="px-5 py-6 md:flex md:gap-8 md:px-10 md:py-10">

        {/* ── Left Column (main content) ── */}
        <div className="min-w-0 flex-1">

          {/* ── Mobile Purchase Card ── */}
          <div className="mb-6 rounded-xl border border-[#0000001A] bg-white p-5 md:hidden">
            {purchaseSidebar}
          </div>

          {/* ── Deskripsi ── */}
          <section className="mb-6 rounded-xl border border-[#0000001A] bg-white p-5 md:mb-8 md:p-6">
            <h2 className="mb-3 font-poppins text-[16px] font-bold text-[#222325] md:text-[18px]">
              Deskripsi
            </h2>
            <p className="font-dmsans text-[13px] leading-relaxed text-[#333333AD] md:text-[14px]">
              Formasi one 1 : Empathize, yaitu pengguna agar bisa menginspirasi langkah mu yang dimulai sebagai
              seorang UX Designer, di sini kamu akan ditantang dengan studi kasus nyata untuk melatih kemampuan 
              berempati kamu, dengan cara mendengarkan kisah dari pengguna nyata melalui wawancara, Dengan studi 
              kasus ini 2 bulan untuk menemukan permasalahan yang paling mendesak. Proses empati ini akan membawamu 
              ke dalam tahapan yang lebih dalam dari seorang UX Designer. Kursus ini dirancang untuk memberi kamu
              fondasi kuat, membangun empati kepada pengguna dan memahami kebutuhan pengguna. Kursus ini
              cocok untuk pemula yang ingin berkarier di bidang UI/UX, maupun profesional yang ingin
              menguasai alat dan teknik modern untuk menciptakan desain pengguna terbaik.
            </p>
          </section>

          {/* ── Belajar bersama Tutor Profesional ── */}
          <section className="mb-6 rounded-xl border border-[#0000001A] bg-white p-5 md:mb-8 md:p-6">
            <h2 className="mb-4 font-poppins text-[16px] font-bold text-[#222325] md:text-[18px]">
              Belajar bersama Tutor Profesional
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {tutors.map((tutor, i) => (
                <div key={i} className="flex flex-col gap-3">
                  {/* Tutor header */}
                  <div className="flex items-center gap-3">
                    <img src={tutor.avatar} alt={tutor.name} className="h-10 w-10 rounded-full object-cover md:h-12 md:w-12" />
                    <div className="min-w-0">
                      <p className="truncate font-dmsans text-[13px] font-semibold text-[#222325] md:text-[14px]">{tutor.name}</p>
                      <p className="truncate font-dmsans text-[11px] text-[#333333AD] md:text-[12px]">{tutor.role}</p>
                    </div>
                  </div>
                  {/* Tutor desc */}
                  <p className="font-dmsans text-[12px] leading-relaxed text-[#333333AD] md:text-[13px]">
                    {tutor.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Kamu akan Mempelajari ── */}
          <section className="mb-6 rounded-xl border border-[#0000001A] bg-white p-5 md:mb-8 md:p-6">
            <h2 className="mb-3 font-poppins text-[16px] font-bold text-[#222325] md:text-[18px]">
              Kamu akan Mempelajari
            </h2>
            <div className="flex flex-col">
              {curriculum.map((item, i) => (
                <AccordionItem key={i} item={item} />
              ))}
            </div>
          </section>

          {/* ── Rating dan Review ── */}
          <section className="mb-6 rounded-xl border border-[#0000001A] bg-white p-5 md:mb-8 md:p-6">
            <h2 className="mb-4 font-poppins text-[16px] font-bold text-[#222325] md:text-[18px]">
              Rating dan Review
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {reviews.map((review, i) => (
                <div key={i} className="flex flex-col gap-3">
                  {/* Reviewer header */}
                  <div className="flex items-center gap-3">
                    <img src={review.avatar} alt={review.name} className="h-10 w-10 rounded-full object-cover md:h-12 md:w-12" />
                    <div className="min-w-0">
                      <p className="truncate font-dmsans text-[13px] font-semibold text-[#222325] md:text-[14px]">{review.name}</p>
                      <p className="truncate font-dmsans text-[11px] text-[#333333AD] md:text-[12px]">{review.role}</p>
                    </div>
                  </div>
                  {/* Stars */}
                  <StarRow rating={review.rating} size={14} />
                  {/* Review text */}
                  <p className="font-dmsans text-[12px] leading-relaxed text-[#333333AD] md:text-[13px]">
                    {review.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* ── Right Sidebar (desktop only) ── */}
        <aside className="hidden md:block md:w-72 md:shrink-0">
          <div className="sticky top-6 rounded-xl border border-[#0000001A] bg-white p-5">
            {purchaseSidebar}
          </div>
        </aside>

      </div>

      {/* ── Video Pembelajaran Terkait Lainnya ── */}
      <section className="px-5 pb-10 md:px-10 md:pb-16">
        <h2 className="mb-2 font-poppins text-[18px] font-bold text-[#222325] md:text-[22px]">
          Video Pembelajaran Terkait Lainnya
        </h2>
        <p className="mb-5 font-dmsans text-[13px] text-[#333333AD] md:text-[14px]">
          Rekomendasi Video Pembelajaran untuk Dipelajari Selanjutnya
        </p>

        {/* Mobile: horizontal scroll */}
        <div className="flex gap-3 overflow-x-auto pb-2 md:hidden [&::-webkit-scrollbar]:hidden">
          {relatedCourses.map((course) => (
            <div key={course.id} className="w-64 shrink-0">
              <CardMaterial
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
            </div>
          ))}
        </div>

        {/* Desktop: 3-column grid */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-5">
          {relatedCourses.map((course) => (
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
      </section>

    </main>
  )
}

export default DetailProduk
