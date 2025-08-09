"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MapPin,
  DollarSign,
  Phone,
  Mail,
  User,
  Search,
  Filter,
  Grid,
  MapIcon,
  BarChart3,
  Heart,
  Share2,
  Eye,
} from "lucide-react"
import dynamic from "next/dynamic"
import { Header } from "@/components/header"

// Dynamically import the map component to avoid SSR issues
const MarketplaceMap = dynamic(() => import("@/components/marketplace-map"), {
  ssr: false,
  loading: () => <div className="h-[500px] bg-muted animate-pulse rounded-lg" />,
})

interface PropertyForSale {
  id: number
  title: string
  location: string
  city: string
  coordinates: [number, number]
  type: string
  size: string
  price: string
  priceValue: number
  description: string
  owner: {
    name: string
    phone: string
    email: string
  }
  features: string[]
  status: "verified" | "pending"
  dateAdded: string
  images: number
}

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("")
  const [locationSearch, setLocationSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [priceFilter, setPriceFilter] = useState("all")
  const [sortBy, setSortBy] = useState("newest")
  const [viewMode, setViewMode] = useState<"grid" | "map" | "analytics">("grid")

  // Sample properties for sale with proper price values
  const propertiesForSale: PropertyForSale[] = [
    {
      id: 1,
      title: "Terrain Résidentiel Gombe",
      location: "Gombe, Kinshasa",
      city: "Kinshasa",
      coordinates: [-4.3317, 15.3139],
      type: "Résidentiel",
      size: "500 m²",
      price: "42,000 USD",
      priceValue: 42000,
      description: "Terrain bien situé dans le quartier résidentiel de Gombe, proche des commodités.",
      owner: {
        name: "Marie Kabila",
        phone: "+243 81 234 5678",
        email: "marie.kabila@email.com",
      },
      features: ["Titre foncier", "Accès routier", "Électricité", "Eau courante"],
      status: "verified",
      dateAdded: "2024-01-15",
      images: 4,
    },
    {
      id: 2,
      title: "Plantation de Café Kisangani",
      location: "Kisangani, Tshopo",
      city: "Kisangani",
      coordinates: [0.5167, 25.2],
      type: "Agricole",
      size: "3.2 hectares",
      price: "23,500 USD",
      priceValue: 23500,
      description: "Plantation de café productive avec infrastructure existante.",
      owner: {
        name: "Jean Mukendi",
        phone: "+243 82 345 6789",
        email: "jean.mukendi@email.com",
      },
      features: ["Plantation établie", "Irrigation", "Stockage", "Route d'accès"],
      status: "verified",
      dateAdded: "2024-01-12",
      images: 6,
    },
    {
      id: 3,
      title: "Villa Moderne Kolwezi",
      location: "Mutoshi, Kolwezi",
      city: "Kolwezi",
      coordinates: [-10.7167, 25.4667],
      type: "Résidentiel",
      size: "800 m²",
      price: "89,000 USD",
      priceValue: 89000,
      description: "Villa moderne avec jardin, garage et piscine dans un quartier sécurisé.",
      owner: {
        name: "Paul Mbuyi",
        phone: "+243 83 456 7890",
        email: "paul.mbuyi@email.com",
      },
      features: ["Villa meublée", "Piscine", "Garage", "Sécurité 24h"],
      status: "verified",
      dateAdded: "2024-01-10",
      images: 8,
    },
    {
      id: 4,
      title: "Complexe Commercial Lubumbashi",
      location: "Centre-ville, Lubumbashi",
      city: "Lubumbashi",
      coordinates: [-11.6792, 27.5069],
      type: "Commercial",
      size: "1,200 m²",
      price: "125,000 USD",
      priceValue: 125000,
      description: "Complexe commercial avec plusieurs boutiques et bureaux en location.",
      owner: {
        name: "Sarah Ngoy",
        phone: "+243 84 567 8901",
        email: "sarah.ngoy@email.com",
      },
      features: ["Revenus locatifs", "Parking", "Sécurité", "Emplacement central"],
      status: "pending",
      dateAdded: "2024-01-08",
      images: 5,
    },
    {
      id: 5,
      title: "Terrain Industriel Likasi",
      location: "Zone Industrielle, Likasi",
      city: "Likasi",
      coordinates: [-10.9833, 26.7333],
      type: "Industriel",
      size: "2.5 hectares",
      price: "180,000 USD",
      priceValue: 180000,
      description: "Grand terrain industriel avec accès ferroviaire et routier.",
      owner: {
        name: "Michel Katanga",
        phone: "+243 85 678 9012",
        email: "michel.katanga@email.com",
      },
      features: ["Accès ferroviaire", "Électricité industrielle", "Eau", "Sécurité"],
      status: "verified",
      dateAdded: "2024-01-05",
      images: 3,
    },
    {
      id: 6,
      title: "Plantation de Café Bukavu",
      location: "Bukavu, Sud-Kivu",
      city: "Bukavu",
      coordinates: [-2.5167, 28.85],
      type: "Agricole",
      size: "4.8 hectares",
      price: "75,000 USD",
      priceValue: 75000,
      description: "Grande plantation de café avec vue sur le lac Kivu.",
      owner: {
        name: "Grace Mulumba",
        phone: "+243 86 789 0123",
        email: "grace.mulumba@email.com",
      },
      features: ["Vue lac", "Café arabica", "Infrastructure", "Transport"],
      status: "verified",
      dateAdded: "2024-01-03",
      images: 7,
    },
  ]

  // Filter and sort properties
  const filteredProperties = useMemo(() => {
    const filtered = propertiesForSale.filter((property) => {
      const matchesSearch =
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.owner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.type.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesLocation =
        locationSearch === "" ||
        property.location.toLowerCase().includes(locationSearch.toLowerCase()) ||
        property.city.toLowerCase().includes(locationSearch.toLowerCase())

      const matchesType = typeFilter === "all" || property.type === typeFilter

      const matchesPrice =
        priceFilter === "all" ||
        (priceFilter === "under50k" && property.priceValue < 50000) ||
        (priceFilter === "50k-100k" && property.priceValue >= 50000 && property.priceValue <= 100000) ||
        (priceFilter === "100k-200k" && property.priceValue >= 100000 && property.priceValue <= 200000) ||
        (priceFilter === "over200k" && property.priceValue > 200000)

      return matchesSearch && matchesLocation && matchesType && matchesPrice
    })

    // Sort properties
    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
        break
      case "oldest":
        filtered.sort((a, b) => new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime())
        break
      case "price-asc":
        filtered.sort((a, b) => a.priceValue - b.priceValue)
        break
      case "price-desc":
        filtered.sort((a, b) => b.priceValue - a.priceValue)
        break
    }

    return filtered
  }, [searchTerm, locationSearch, typeFilter, priceFilter, sortBy])

  // Analytics data
  const totalProperties = propertiesForSale.length
  const totalValue = propertiesForSale.reduce((sum, p) => sum + p.priceValue, 0)
  const averagePrice = totalValue / totalProperties
  const verifiedCount = propertiesForSale.filter((p) => p.status === "verified").length

  const cityDistribution = propertiesForSale.reduce(
    (acc, property) => {
      acc[property.city] = (acc[property.city] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto py-8 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-green-600">Marché Foncier</h1>
            <p className="text-muted-foreground">Découvrez les propriétés disponibles à l'achat</p>
          </div>
          <div className="flex gap-2">
            <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}>
              <Grid className="h-4 w-4 mr-2" />
              Grille
            </Button>
            <Button variant={viewMode === "map" ? "default" : "outline"} size="sm" onClick={() => setViewMode("map")}>
              <MapIcon className="h-4 w-4 mr-2" />
              Carte
            </Button>
            <Button
              variant={viewMode === "analytics" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("analytics")}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Statistiques
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Propriétés Disponibles</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{totalProperties}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Valeur Totale</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalValue.toLocaleString()} USD</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Prix Moyen</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(averagePrice).toLocaleString()} USD</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vérifiées</CardTitle>
              <Eye className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{verifiedCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Recherche et Filtres
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher propriétés, propriétaires..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <Input
                  placeholder="Ville ou région..."
                  value={locationSearch}
                  onChange={(e) => setLocationSearch(e.target.value)}
                />
              </div>
              <div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent className="z-[10000]">
                    <SelectItem value="all">Tous types</SelectItem>
                    <SelectItem value="Résidentiel">Résidentiel</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Industriel">Industriel</SelectItem>
                    <SelectItem value="Agricole">Agricole</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Select value={priceFilter} onValueChange={setPriceFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Prix" />
                  </SelectTrigger>
                  <SelectContent className="z-[10000]">
                    <SelectItem value="all">Tous prix</SelectItem>
                    <SelectItem value="under50k">Moins de 50k USD</SelectItem>
                    <SelectItem value="50k-100k">50k - 100k USD</SelectItem>
                    <SelectItem value="100k-200k">100k - 200k USD</SelectItem>
                    <SelectItem value="over200k">Plus de 200k USD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Trier par" />
                  </SelectTrigger>
                  <SelectContent className="z-[10000]">
                    <SelectItem value="newest">Plus récent</SelectItem>
                    <SelectItem value="oldest">Plus ancien</SelectItem>
                    <SelectItem value="price-asc">Prix croissant</SelectItem>
                    <SelectItem value="price-desc">Prix décroissant</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content based on view mode */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 relative">
                  <div className="absolute top-4 left-4">
                    <Badge className={property.status === "verified" ? "bg-green-600" : "bg-yellow-600"}>
                      {property.status === "verified" ? "Vérifié" : "En attente"}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="text-2xl font-bold text-green-700">{property.price}</div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{property.title}</CardTitle>
                  <CardDescription className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {property.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <div className="font-medium">{property.type}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Superficie:</span>
                      <div className="font-medium">{property.size}</div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2">{property.description}</p>

                  <div className="flex flex-wrap gap-1">
                    {property.features.slice(0, 3).map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {property.features.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{property.features.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{property.owner.name}</span>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline" className="h-8 px-2 bg-transparent">
                          <Phone className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-8 px-2 bg-transparent">
                          <Mail className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <Button className="w-full mt-3 bg-green-600 hover:bg-green-700">Contacter Vendeur</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {viewMode === "map" && (
          <Card>
            <CardHeader>
              <CardTitle>Carte des Propriétés</CardTitle>
              <CardDescription>Explorez les propriétés disponibles sur la carte interactive</CardDescription>
            </CardHeader>
            <CardContent>
              <MarketplaceMap properties={filteredProperties} />
            </CardContent>
          </Card>
        )}

        {viewMode === "analytics" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Distribution par Ville</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(cityDistribution).map(([city, count]) => (
                    <div key={city} className="flex justify-between items-center">
                      <span className="font-medium">{city}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-600 rounded-full"
                            style={{ width: `${(count / totalProperties) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Répartition par Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["Résidentiel", "Commercial", "Industriel", "Agricole"].map((type) => {
                    const count = propertiesForSale.filter((p) => p.type === type).length
                    return (
                      <div key={type} className="flex justify-between items-center">
                        <span className="font-medium">{type}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-600 rounded-full"
                              style={{ width: `${(count / totalProperties) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground">{count}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {filteredProperties.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <div className="text-muted-foreground">Aucune propriété trouvée avec les critères sélectionnés.</div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
