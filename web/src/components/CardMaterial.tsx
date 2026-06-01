import starFull from '@/assets/star_01.svg'
import starHalf from '@/assets/star_03.svg'
import starEmpty from '@/assets/star_04.svg'

type CardMaterialProps = {
  imgUrl: string
  titleCard: string
  descriptionCard: string
  profileImg: string
  profession: string
  author: string
  rating: number
  jumlahReviews: number
  price: string
}

/* ── Dynamic star row based on rating (0–5, supports .5) ── */
const StarRow = ({ rating }: { rating: number }) => {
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
          className="h-5 w-5"
        />
      ))}
    </div>
  )
}

const CardMaterial = ({
  imgUrl,
  titleCard,
  descriptionCard,
  profileImg,
  author,
  profession,
  jumlahReviews,
  price,
  rating,
}: CardMaterialProps) => {
  return (
    <div className="flex w-full flex-col rounded-xl border border-[#0000001A] bg-white overflow-hidden">

      {/* ══════════════════════════════════════════
          MOBILE LAYOUT  (horizontal: image left)
          ══════════════════════════════════════════ */}
      <div className="flex flex-col gap-2 px-3 py-3 md:hidden">
        {/* Top row */}
        <div className="flex flex-row items-start gap-3">
          <img
            src={imgUrl}
            alt={titleCard}
            className="h-21 w-21 shrink-0 rounded-lg object-cover"
          />
          <div className="flex min-w-0 flex-col gap-2 pt-0.5">
            <p className="line-clamp-2 font-poppins text-[14px] font-semibold leading-snug text-[#222325]">
              {titleCard}
            </p>
            <div className="flex flex-row items-center gap-2">
              <img src={profileImg} alt={author} className="h-8 w-8 shrink-0 rounded-full object-cover" />
              <div className="min-w-0">
                <p className="truncate font-dmsans text-[13px] font-medium text-[#222325]">{author}</p>
                <p className="truncate font-dmsans text-[11px] text-[#333333AD]">{profession}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[#0000000A]" />

        {/* Stars + price */}
        <div className="flex flex-row items-center justify-between px-0.5">
          <div className="flex flex-row items-center gap-1.5">
            <StarRow rating={rating} />
            <span className="font-dmsans text-xs text-[#333333AD] underline underline-offset-2">
              {rating} ({jumlahReviews})
            </span>
          </div>
          <span className="font-poppins text-[14px] font-semibold text-[#3ECF4C]">
            {price}
          </span>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          DESKTOP LAYOUT  (vertical: image top)
          ══════════════════════════════════════════ */}
      <div className="hidden md:flex md:flex-col md:m-5">
        {/* Cover image — large, full-width top */}
        <img
          src={imgUrl}
          alt={titleCard}
          className="h-44 object-cover shrink-0 rounded-lg md:h-48"
        />

        {/* Card body */}
        <div className="flex flex-1 flex-col gap-3">
          {/* Title */}
          <h3 className="line-clamp-2 pt- font-poppins text-[18px] font-bold leading-snug text-[#222325] pt-5">
            {titleCard}
          </h3>

          {/* Description */}
          <p className="line-clamp-2 font-dmsans text-[16px] leading-relaxed text-[#333333AD]">
            {descriptionCard}
          </p>

          {/* Author row */}
          <div className="flex flex-row items-center gap-2">
            <img
              src={profileImg}
              alt={author}
              className="h-10 w-10 rounded-md object-cover"
            />
            <div className="min-w-0">
              <p className="truncate font-dmsans text-[15px] font-medium text-[#222325]">
                {author}
              </p>
              <p className="truncate font-dmsans text-[14px] text-[#333333AD]">
                {profession}
              </p>
            </div>
          </div>

          {/* Stars + price */}
          <div className="flex flex-row items-center justify-between pt-1">
            <div className="flex flex-row items-center gap-1.5">
              <StarRow rating={rating} />
              <span className="font-dmsans text-[16px] text-[#333333AD] underline underline-offset-2">
                {rating} ({jumlahReviews})
              </span>
            </div>
            <span className="font-poppins text-[24px] font-semibold text-[#3ECF4C]">
              {price}
            </span>
          </div>
        </div>
      </div>

    </div>
  )
}

export default CardMaterial