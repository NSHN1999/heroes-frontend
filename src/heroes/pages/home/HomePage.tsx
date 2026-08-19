import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotron } from "@/components/customs/CustomJumbotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { useState } from "react"
import { CustomPagination } from "@/components/customs/CustomPagination"
import { CustomBreadCrumbs } from "@/components/customs/CustomBreadCrumbs"

export const HomePage = () => {

  const [activeTab, setActiveTab] = useState<"all" | "favorites" | "heroes" | "villains">("all");

  return (
    <>
      <>
        {/* Header */}
        <CustomJumbotron
          title={"Universion de SuperHéroes"}
          description={"Descubre, explora y administra super héroes y villanos"}
        />

        <CustomBreadCrumbs 
          currentPage="Super heroes"
        />

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Tabs */}
        <Tabs value={activeTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" onClick={() => setActiveTab("all")}>All Characters (16)</TabsTrigger>
            <TabsTrigger value="favorites" onClick={() => setActiveTab("favorites")}>Favorites (3)</TabsTrigger>
            <TabsTrigger value="heroes" onClick={() => setActiveTab("heroes")}>Heroes (12)</TabsTrigger>
            <TabsTrigger value="villains" onClick={() => setActiveTab("villains")}>Villains (2)</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {/* Mostrar todos los personajes */}
            <HeroGrid />
          </TabsContent>
          <TabsContent value="favorites">
            <h1>Favoritos</h1>
            {/* Mosta los favoritos */}
            <HeroGrid />
          </TabsContent>
          <TabsContent value="heroes">
            <h1>Heroes</h1>
            {/* Mostrar todos los heroes */}
            <HeroGrid />
          </TabsContent>
          <TabsContent value="villains">
            <h1>Villanos</h1>
            {/* Mostrar todos los villanos */}
            <HeroGrid />
          </TabsContent>
        </Tabs>

        {/* Pagination */}
        <CustomPagination totalPage={8}/>
      </>
    </>
  )
};