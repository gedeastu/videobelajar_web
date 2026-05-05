import { Card } from "./ui/card"

type CardMaterialProps = {
  imgUrl: string
}

const CardMaterial = ({ imgUrl }: CardMaterialProps) => {
  return (
    <Card size="default">
        <img src={imgUrl} alt="" />
    </Card>
  )
}

export default CardMaterial