import {Tabs,TabsContent,TabsList,TabsTrigger} from "@/components/ui/tabs"
import Avatar01 from "@/assets/avatar_01.png"
import Avatar02 from "@/assets/avatar_02.png"
import Avatar03 from "@/assets/avatar_03.png"
import Avatar04 from "@/assets/avatar_04.png"
import Avatar05 from "@/assets/avatar_05.png"
import Avatar06 from "@/assets/avatar_06.png"
import Avatar07 from "@/assets/avatar_07.png"
import Avatar08 from "@/assets/avatar_08.png"
import Avatar09 from "@/assets/avatar_09.png"
import Cover01 from "@/assets/cover_01.png"
import Cover02 from "@/assets/cover_02.png"
import Cover03 from "@/assets/cover_03.png"
import Cover04 from "@/assets/cover_04.png"
import Cover05 from "@/assets/cover_05.png"
import Cover06 from "@/assets/cover_06.png"
import Cover07 from "@/assets/cover_07.png"
import Cover08 from "@/assets/cover_08.png"
import Cover09 from "@/assets/cover_09.png"
import CardMaterial from "./CardMaterial"


const CategoryTabs = () => {
  const categories = [
    { 
        id: 'semuaKelas', 
        name: 'Semua Kelas',
        items:[
            {
                id:1,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar01,
                    cover: Cover01
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:2,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar02,
                    cover: Cover02
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:3,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar03,
                    cover: Cover03
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:4,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar04,
                    cover: Cover04
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:5,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar05,
                    cover: Cover05
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:6,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar06,
                    cover: Cover06
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:7,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar07,
                    cover: Cover07
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:8,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar08,
                    cover: Cover08
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:9,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar09,
                    cover: Cover09
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            }
        ]
    },
    { 
        id: 'pemasaran', 
        name: 'Pemasaran',
        items:[
            {
                id:1,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar01,
                    cover: Cover01
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:2,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar02,
                    cover: Cover02
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:3,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar03,
                    cover: Cover03
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:4,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar04,
                    cover: Cover04
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:5,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar05,
                    cover: Cover05
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:6,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar06,
                    cover: Cover06
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:7,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar07,
                    cover: Cover07
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:8,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar08,
                    cover: Cover08
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:9,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar09,
                    cover: Cover09
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            }
        ]
    },
    {
        id: "desain",
        name: "Desain",
        items:[
            {
                id:1,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar01,
                    cover: Cover01
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:2,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar02,
                    cover: Cover02
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:3,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar03,
                    cover: Cover03
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:4,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar04,
                    cover: Cover04
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:5,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar05,
                    cover: Cover05
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:6,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar06,
                    cover: Cover06
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:7,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar07,
                    cover: Cover07
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:8,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar08,
                    cover: Cover08
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:9,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar09,
                    cover: Cover09
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            }
        ]
    },
    {
        id: "pengembanganDiri",
        name: "Pengembangan Diri",
        items:[
            {
                id:1,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar01,
                    cover: Cover01
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:2,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar02,
                    cover: Cover02
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:3,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar03,
                    cover: Cover03
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:4,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar04,
                    cover: Cover04
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:5,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar05,
                    cover: Cover05
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:6,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar06,
                    cover: Cover06
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:7,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar07,
                    cover: Cover07
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:8,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar08,
                    cover: Cover08
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:9,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar09,
                    cover: Cover09
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            }
        ]
    },
    {
        id:"bisnis",
        name: "Bisnis",
        items:[
            {
                id:1,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar01,
                    cover: Cover01
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:2,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar02,
                    cover: Cover02
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:3,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar03,
                    cover: Cover03
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:4,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar04,
                    cover: Cover04
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:5,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar05,
                    cover: Cover05
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:6,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar06,
                    cover: Cover06
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:7,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar07,
                    cover: Cover07
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:8,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar08,
                    cover: Cover08
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            },
            {
                id:9,
                title:"Big 4 Auditor Financial Analyst",
                desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
                profile:{
                    name:"Jenna Ortega",
                    profession:"Senior Accountant",
                    profileImg: Avatar09,
                    cover: Cover09
                },
                price:"Rp 300K",
                jumlahReviewers:86,
                rating:3.5
            }
        ]
    }
  ]

  return (
    <Tabs defaultValue={"semuaKelas"} className="min-w-0">
            <TabsList variant={`line`} className="max-w-full h-max justify-start rounded-none bg-transparent overflow-x-auto gap-8 [&::-webkit-scrollbar]:hidden">
                {
                    categories.map(categoriesItem => {
                        return  <TabsTrigger
                                key={categoriesItem.id}
                                value={categoriesItem.id}
                                className="
                                    relative
                                    px-0
                                    font-dmsans
                                    text-[14px]
                                    font-medium
                                    pb-3
                                    data-active:!text-[#FF3D1F]
                                    data-active:!font-semibold
                                    after:absolute after:left-0 after:bottom-0
                                    after:h-[3px] after:w-0 after:rounded-full after:bg-[#FF3D1F]
                                    data-active:after:w-13
                                    after:transition-all after:duration-200
                                "
                                >
                                    {categoriesItem.name}
                                </TabsTrigger>

                    })
                }
            </TabsList>
            {
                categories.map((item)=>{
                    return <TabsContent key={item.id} value={item.id}>
                        <div className="flex flex-col gap-3 pt-3 md:grid md:grid-cols-3 md:gap-7 md:pt-3">
                            {item.items.map((subItem) => (
                               <CardMaterial key={subItem.id} author={subItem.profile.name} imgUrl={subItem.profile.cover} profession={subItem.profile.profession} profileImg={subItem.profile.profileImg} titleCard={subItem.title} descriptionCard={subItem.desc} jumlahReviews={subItem.jumlahReviewers} price={subItem.price} rating={subItem.rating}/>
                            ))}
                        </div>
                    </TabsContent>
                })
            }
    </Tabs>
  )
}

export default CategoryTabs
