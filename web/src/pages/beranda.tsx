import Hero from '@/components/Hero'
import HeroBeranda from '@/assets/heroBeranda.jpg'
import { Button } from '@/components/ui/button'
import CategoryTabs from '@/components/CategoryTabs'
import Newsletter from '@/components/Newsletter'

const Beranda = () => {
  return (
    <>
    <main className='flex min-w-0 flex-col gap-8 overflow-x-hidden bg-[#FFFDF3] px-5 py-8 md:px-10 md:gap-10 md:py-15'>
        <Hero imageUrl={HeroBeranda} className='w-full rounded-xl py-10 md:h-110'>
         <div className='flex h-full min-w-0 flex-col items-center justify-center px-4 md:px-12'>
            <h1 className='mb-3 w-65 text-center font-poppins font-bold leading-tight text-white text-[24px] md:w-225 md:text-[48px] md:leading-[1.3]'>
                Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
            </h1>
            <p className='mb-5 w-70 text-center text-white text-[14px] md:w-full md:max-w-2xl md:text-[15px] lg:text-base'>Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.</p>
            <Button className='mx-auto whitespace-normal rounded-lg bg-[#3ECF4C] text-center font-dmsans text-white w-70 h-10 text-[13px] md:w-auto md:px-8 md:h-12 md:text-[15px]'>
                Temukan Video Course untuk Dipelajari!
            </Button>
         </div>
        </Hero>
        <div>
            <h2 className='font-poppins text-2xl font-semibold text-[#222325] md:text-[32px]'>Koleksi Video Pembelajaran Unggulan</h2>
            <p className='font-dmsans text-[16px] text-[#333333AD]'>Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</p>
        </div>
        <CategoryTabs/>
        <Newsletter />
      </main>
    </>
  )
}

export default Beranda
