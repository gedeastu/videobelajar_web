import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card"

type CardMaterialProps = {
  imgUrl: string
  titleCard: string
  descriptionCard: string
  profileImg:string
  profession:string
  author:string
}

const CardMaterial = ({ imgUrl,titleCard, descriptionCard, profileImg, author, profession }: CardMaterialProps) => {
  return (
    <Card size="default">
        <img src={imgUrl} alt="material_number" />
        <CardHeader>
          <CardTitle>
            {titleCard}
          </CardTitle>
          <CardDescription>
            <p>{descriptionCard}</p>
            <div className="flex flex-row items-center">
              <img src={profileImg} alt="profilePict" />
              <div>
                <h3>{author}</h3>
                <p>{profession}</p>
              </div>
            </div>
          </CardDescription>
        </CardHeader>
        <CardFooter>
          
        </CardFooter>
    </Card>
  )
}

export default CardMaterial