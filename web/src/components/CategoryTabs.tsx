import {Tabs,TabsContent,TabsList,TabsTrigger} from "@/components/ui/tabs"
const CategoryTabs = () => {
  const categories = [
    { 
        id: 'semuaKelas', 
        name: 'Semua Kelas',
        items:[
            {}
        ]
    },
    { 
        id: 'pemasaran', 
        name: 'Pemasaran',
        items:[
            {}
        ]
    },
    {
        id: "desain",
        name: "Desain",
        items:[
            {}
        ]
    },
    {
        id: "pengembanganDiri",
        title: "Pengembangan Diri",
        items:[
            {}
        ]
    },
    {
        id:"bisnis",
        name: "Bisnis",
        items:[
            {}
        ]
    }
  ]
  return (
    <Tabs defaultValue={"semuaKelas"}>
            <TabsList>
                {
                    categories.map(categoriesItem => {
                        return  <TabsTrigger value={categoriesItem.id}>{categoriesItem.name || categoriesItem.title}</TabsTrigger>
                    })
                }
            </TabsList>
            <TabsContent value={`semuaKelas`}>

            </TabsContent>
            <TabsContent value={`pemasaran`}>

            </TabsContent>
            <TabsContent value={`desain`}>

            </TabsContent>
            <TabsContent value={`pengembanganDiri`}>

            </TabsContent>
            <TabsContent value={`bisnis`}>

            </TabsContent>
    </Tabs> 
  )
}

export default CategoryTabs