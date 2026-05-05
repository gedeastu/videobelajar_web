import Hero from '@/components/Hero'
import HeroBeranda from '@/assets/heroBeranda.jpg'
import { Button } from '@/components/ui/button'
import CategoryTabs from '@/components/CategoryTabs'

const Beranda = () => {
  return (
    <>
    <main className='px-[120px] py-[64px] flex flex-col gap-[50px] bg-[#FFFDF3]'>
        <Hero imageUrl={HeroBeranda} className='h-[440px] w-full rounded-xl'>
         <div className='flex flex-col items-center justify-center h-full'>
            <h1 className='text-white font-poppins font-bold text-[48px] text-center w-[920px] mb-3 leading-16'>
                Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
            </h1>
            <p className='w-[920px] text-center text-white mb-3'>Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.</p>
            <Button className={`bg-[#3ECF4C] font-dmsans text-[16px] p-4 text-white mx-auto`}>
                Temukan Video Course untuk Dipelajari!
            </Button>
         </div>
        </Hero>
        <div>
            <h2 className='font-poppins font-[600] text-[32px] text-[#222325]'>Koleksi Video Pembelajaran Unggulan</h2>
            <p className='font-dmsans text-[16px] text-[#333333AD]'>Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</p>
        </div>
        <CategoryTabs/>
      </main>
    </>
  )
}

export default Beranda