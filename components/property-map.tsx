"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import "leaflet/dist/leaflet.css"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Search, FileText, ImageIcon, User, Phone, Navigation } from "lucide-react"

// Extended sample properties data with more locations across DRC
const properties = [
  {
    id: 1,
    title: "Terrain Résidentiel - Kolwezi Centre",
    owner: "Marie Kabamba",
    location: "Kolwezi, Mutoshi",
    coordinates: [-10.7158, 25.4663] as [number, number],
    searchKeywords: ["kolwezi", "mutoshi", "centre", "résidentiel"],
    documentationStatus: "complete",
    urgency: "low",
    area: "2500 m²",
    price: "$45,000",
    documents: ["Titre de propriété", "Plan cadastral", "Certificat d'occupation"],
    images: 8,
    contact: "+243 81 234 5678",
    description: "Terrain résidentiel bien situé dans le centre de Kolwezi, quartier Mutoshi",
  },
  {
    id: 2,
    title: "Concession Minière - Kolwezi Sud",
    owner: "Jean-Baptiste Mwamba",
    location: "Kolwezi, Zone Sud",
    coordinates: [-10.7458, 25.4863] as [number, number],
    searchKeywords: ["kolwezi", "sud", "minier", "concession"],
    documentationStatus: "incomplete",
    urgency: "high",
    area: "15 hectares",
    price: "$120,000",
    documents: ["Permis d'exploitation", "Étude d'impact"],
    images: 12,
    contact: "+243 82 345 6789",
    description: "Concession minière avec potentiel élevé en cuivre et cobalt",
  },
  {
    id: 3,
    title: "Propriété Commerciale - Kinshasa Gombe",
    owner: "Société IMMOCO",
    location: "Kinshasa, Gombe",
    coordinates: [-4.3317, 15.3139] as [number, number],
    searchKeywords: ["kinshasa", "gombe", "commercial", "bureau"],
    documentationStatus: "pending",
    urgency: "medium",
    area: "800 m²",
    price: "$85,000",
    documents: ["Acte de vente", "Permis de construire"],
    images: 15,
    contact: "+243 81 456 7890",
    description: "Immeuble commercial au cœur du quartier des affaires de Gombe",
  },
  {
    id: 4,
    title: "Terrain Agricole - Lubumbashi",
    owner: "Coopérative AGRI-LUB",
    location: "Lubumbashi, Périphérie",
    coordinates: [-11.6792, 27.4794] as [number, number],
    searchKeywords: ["lubumbashi", "agricole", "ferme", "périphérie"],
    documentationStatus: "complete",
    urgency: "low",
    area: "50 hectares",
    price: "$75,000",
    documents: ["Titre foncier", "Certificat agricole", "Plan topographique"],
    images: 6,
    contact: "+243 83 567 8901",
    description: "Vaste terrain agricole fertile, idéal pour l'agriculture moderne",
  },
  {
    id: 5,
    title: "Villa Moderne - Kolwezi Mutoshi",
    owner: "Dr. Patience Mukendi",
    location: "Kolwezi, Mutoshi Résidentiel",
    coordinates: [-10.7058, 25.4563] as [number, number],
    searchKeywords: ["kolwezi", "mutoshi", "villa", "résidentiel", "moderne"],
    documentationStatus: "complete",
    urgency: "low",
    area: "1200 m²",
    price: "$95,000",
    documents: ["Titre de propriété", "Permis de construire", "Certificat d'habitation"],
    images: 20,
    contact: "+243 84 678 9012",
    description: "Villa moderne avec jardin dans le quartier résidentiel de Mutoshi",
  },
  {
    id: 6,
    title: "Complexe Commercial - Likasi Centre",
    owner: "Groupe LIKASI INVEST",
    location: "Likasi, Centre-ville",
    coordinates: [-10.9847, 26.7384] as [number, number],
    searchKeywords: ["likasi", "commercial", "centre", "complexe"],
    documentationStatus: "pending",
    urgency: "medium",
    area: "3200 m²",
    price: "$150,000",
    documents: ["Titre de propriété", "Permis commercial"],
    images: 18,
    contact: "+243 85 789 0123",
    description: "Grand complexe commercial au centre de Likasi avec parking",
  },
  {
    id: 7,
    title: "Terrain Industriel - Mbuji-Mayi",
    owner: "SARL DIAMOND LAND",
    location: "Mbuji-Mayi, Zone Industrielle",
    coordinates: [-6.1591, 23.589] as [number, number],
    searchKeywords: ["mbuji-mayi", "industriel", "diamant", "zone"],
    documentationStatus: "incomplete",
    urgency: "high",
    area: "8 hectares",
    price: "$200,000",
    documents: ["Concession industrielle"],
    images: 10,
    contact: "+243 86 890 1234",
    description: "Terrain industriel stratégique près des mines de diamant",
  },
  {
    id: 8,
    title: "Résidence Familiale - Kananga",
    owner: "Famille Tshisekedi",
    location: "Kananga, Quartier Résidentiel",
    coordinates: [-5.8963, 22.4164] as [number, number],
    searchKeywords: ["kananga", "résidentiel", "famille", "maison"],
    documentationStatus: "complete",
    urgency: "low",
    area: "1800 m²",
    price: "$65,000",
    documents: ["Titre de propriété", "Plan architectural", "Certificat d'habitation"],
    images: 14,
    contact: "+243 87 901 2345",
    description: "Belle résidence familiale dans un quartier calme de Kananga",
  },
  {
    id: 9,
    title: "Plantation de Café - Kisangani",
    owner: "Coopérative CAFÉ CONGO",
    location: "Kisangani, Périphérie Est",
    coordinates: [0.5167, 25.1833] as [number, number],
    searchKeywords: ["kisangani", "café", "plantation", "agricole"],
    documentationStatus: "pending",
    urgency: "medium",
    area: "25 hectares",
    price: "$90,000",
    documents: ["Concession agricole", "Permis d'exploitation"],
    images: 12,
    contact: "+243 88 012 3456",
    description: "Plantation de café arabica avec infrastructure de traitement",
  },
  {
    id: 10,
    title: "Hôtel Touristique - Bukavu",
    owner: "BUKAVU TOURISM Ltd",
    location: "Bukavu, Bord du Lac Kivu",
    coordinates: [-2.5083, 28.8608] as [number, number],
    searchKeywords: ["bukavu", "hôtel", "tourisme", "lac", "kivu"],
    documentationStatus: "complete",
    urgency: "low",
    area: "5000 m²",
    price: "$300,000",
    documents: ["Titre de propriété", "Licence touristique", "Permis de construire"],
    images: 25,
    contact: "+243 89 123 4567",
    description: "Hôtel de luxe avec vue panoramique sur le lac Kivu",
  },
  {
    id: 11,
    title: "Marché Central - Goma",
    owner: "Ville de Goma",
    location: "Goma, Centre Commercial",
    coordinates: [-1.6792, 29.2228] as [number, number],
    searchKeywords: ["goma", "marché", "commercial", "centre"],
    documentationStatus: "incomplete",
    urgency: "high",
    area: "4500 m²",
    price: "$180,000",
    documents: ["Acte de propriété publique"],
    images: 8,
    contact: "+243 90 234 5678",
    description: "Grand marché central nécessitant une rénovation complète",
  },
  {
    id: 12,
    title: "Ferme d'Élevage - Matadi",
    owner: "ELEVAGE KONGO SARL",
    location: "Matadi, Route de Boma",
    coordinates: [-5.8167, 13.45] as [number, number],
    searchKeywords: ["matadi", "élevage", "ferme", "bétail"],
    documentationStatus: "pending",
    urgency: "medium",
    area: "30 hectares",
    price: "$110,000",
    documents: ["Concession d'élevage", "Certificat vétérinaire"],
    images: 16,
    contact: "+243 91 345 6789",
    description: "Grande ferme d'élevage de bovins avec infrastructure moderne",
  },
  {
    id: 13,
    title: "Zone Résidentielle - Kinshasa Lemba",
    owner: "PROMOTEUR LEMBA",
    location: "Kinshasa, Lemba",
    coordinates: [-4.4167, 15.2833] as [number, number],
    searchKeywords: ["kinshasa", "lemba", "résidentiel", "lotissement"],
    documentationStatus: "complete",
    urgency: "low",
    area: "12 hectares",
    price: "$250,000",
    documents: ["Plan de lotissement", "Titre de propriété", "Permis d'aménagement"],
    images: 22,
    contact: "+243 92 456 7890",
    description: "Nouveau lotissement résidentiel avec toutes commodités",
  },
  {
    id: 14,
    title: "Usine Textile - Lubumbashi Sud",
    owner: "TEXTILE KATANGA SA",
    location: "Lubumbashi, Zone Industrielle Sud",
    coordinates: [-11.7292, 27.4294] as [number, number],
    searchKeywords: ["lubumbashi", "textile", "usine", "industriel"],
    documentationStatus: "incomplete",
    urgency: "high",
    area: "6 hectares",
    price: "$320,000",
    documents: ["Permis industriel"],
    images: 11,
    contact: "+243 93 567 8901",
    description: "Ancienne usine textile à rénover avec équipements inclus",
  },
  {
    id: 15,
    title: "Terrain de Sport - Kolwezi Nord",
    owner: "Association SPORT KOLWEZI",
    location: "Kolwezi, Quartier Nord",
    coordinates: [-10.6858, 25.4463] as [number, number],
    searchKeywords: ["kolwezi", "sport", "terrain", "football"],
    documentationStatus: "complete",
    urgency: "low",
    area: "2 hectares",
    price: "$35,000",
    documents: ["Titre de propriété", "Permis d'exploitation sportive"],
    images: 9,
    contact: "+243 94 678 9012",
    description: "Complexe sportif avec terrain de football et piste d'athlétisme",
  },
]

// Location coordinates for major DRC cities and areas
const locationCoordinates: { [key: string]: [number, number] } = {
  kolwezi: [-10.7158, 25.4663],
  mutoshi: [-10.7058, 25.4563],
  kinshasa: [-4.3317, 15.3139],
  gombe: [-4.3217, 15.3239],
  lemba: [-4.4167, 15.2833],
  lubumbashi: [-11.6792, 27.4794],
  likasi: [-10.9847, 26.7384],
  "mbuji-mayi": [-6.1591, 23.589],
  kananga: [-5.8963, 22.4164],
  kisangani: [0.5167, 25.1833],
  bukavu: [-2.5083, 28.8608],
  goma: [-1.6792, 29.2228],
  matadi: [-5.8167, 13.45],
}

const documentationStatusColors = {
  complete: "bg-green-100 text-green-800 border-green-200",
  incomplete: "bg-red-100 text-red-800 border-red-200",
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
}

const documentationStatusLabels = {
  complete: "Complet",
  incomplete: "Incomplet",
  pending: "En attente",
}

const urgencyColors = {
  low: "bg-blue-100 text-blue-800 border-blue-200",
  medium: "bg-orange-100 text-orange-800 border-orange-200",
  high: "bg-red-100 text-red-800 border-red-200",
}

const urgencyLabels = {
  low: "Faible",
  medium: "Moyen",
  high: "Urgent",
}

export default function PropertyMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [locationSearch, setLocationSearch] = useState("")
  const [selectedDocumentationStatus, setSelectedDocumentationStatus] = useState<string>("all")
  const [selectedUrgency, setSelectedUrgency] = useState<string>("all")
  const [mapView, setMapView] = useState<"street" | "satellite">("street")
  const [isLoaded, setIsLoaded] = useState(false)
  const [selectedTab, setSelectedTab] = useState("map")
  const [searchResults, setSearchResults] = useState<string>("")

  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return
    if (mapInstanceRef.current?.map) return

    const initMap = async () => {
      const L = (await import("leaflet")).default

      // Fix default markers
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      })

      const map = L.map(mapRef.current).setView([-4.0383, 21.7587], 6)

      const streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      })

      const satelliteLayer = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "© Esri",
        },
      )

      streetLayer.addTo(map)

      mapInstanceRef.current = {
        map,
        baseLayers: {
          street: streetLayer,
          satellite: satelliteLayer,
        },
      }

      setIsLoaded(true)
      addPropertyMarkers(L, map)
    }

    initMap()

    return () => {
      if (mapInstanceRef.current?.map) {
        mapInstanceRef.current.map.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (selectedTab === "map" && mapInstanceRef.current?.map) {
      setTimeout(() => {
        mapInstanceRef.current.map.invalidateSize()
      }, 300)
    }
  }, [selectedTab])

  const handleMapViewChange = (view: "street" | "satellite") => {
    if (!mapInstanceRef.current) return

    const { map, baseLayers } = mapInstanceRef.current
    map.eachLayer((layer: any) => {
      if (layer._url) {
        map.removeLayer(layer)
      }
    })
    baseLayers[view].addTo(map)
    setMapView(view)
  }

  const handleTabChange = (value: string) => {
    setSelectedTab(value)
  }

  const addPropertyMarkers = (L: any, map: any) => {
    // Clear existing markers
    markersRef.current.forEach((marker) => map.removeLayer(marker))
    markersRef.current = []

    const filteredProperties = getFilteredProperties()

    filteredProperties.forEach((property) => {
      // Create custom numbered icon based on documentation status
      let iconColor = "#10b981" // green for complete
      if (property.documentationStatus === "incomplete") iconColor = "#ef4444" // red
      if (property.documentationStatus === "pending") iconColor = "#f59e0b" // yellow

      const customIcon = L.divIcon({
        html: `
          <div style="
            background-color: ${iconColor}; 
            width: 32px; 
            height: 32px; 
            border-radius: 50%; 
            border: 3px solid white; 
            box-shadow: 0 3px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 14px;
            cursor: pointer;
            transition: transform 0.2s;
          " onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
            ${property.id}
          </div>
        `,
        className: "custom-marker",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      })

      const marker = L.marker(property.coordinates, { icon: customIcon }).addTo(map)

      const popupContent = `
        <div style="
          padding: 16px; 
          min-width: 280px; 
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1.5;
          z-index: 10000;
        ">
          <h3 style="
            font-size: 18px; 
            font-weight: 600; 
            margin: 0 0 12px 0; 
            color: #1f2937;
          ">${property.title}</h3>
          
          <div style="margin-bottom: 12px;">
            <span style="
              display: inline-block;
              padding: 4px 8px;
              border-radius: 12px;
              font-size: 11px;
              font-weight: 600;
              margin-right: 6px;
              ${
                property.documentationStatus === "complete"
                  ? "background-color: #dcfce7; color: #166534; border: 1px solid #bbf7d0;"
                  : property.documentationStatus === "incomplete"
                    ? "background-color: #fef2f2; color: #dc2626; border: 1px solid #fecaca;"
                    : "background-color: #fef3c7; color: #d97706; border: 1px solid #fed7aa;"
              }
            ">
              ${documentationStatusLabels[property.documentationStatus as keyof typeof documentationStatusLabels]}
            </span>
            <span style="
              display: inline-block;
              padding: 4px 8px;
              border-radius: 12px;
              font-size: 11px;
              font-weight: 600;
              ${
                property.urgency === "low"
                  ? "background-color: #dbeafe; color: #1d4ed8; border: 1px solid #bfdbfe;"
                  : property.urgency === "medium"
                    ? "background-color: #fed7aa; color: #ea580c; border: 1px solid #fdba74;"
                    : "background-color: #fef2f2; color: #dc2626; border: 1px solid #fecaca;"
              }
            ">
              ${urgencyLabels[property.urgency as keyof typeof urgencyLabels]}
            </span>
          </div>
          
          <div style="
            display: grid; 
            gap: 8px; 
            font-size: 14px; 
            margin-bottom: 12px;
          ">
            <div><strong style="color: #374151;">👤 Propriétaire:</strong> ${property.owner}</div>
            <div><strong style="color: #374151;">📍 Localisation:</strong> ${property.location}</div>
            <div><strong style="color: #374151;">📐 Superficie:</strong> ${property.area}</div>
            <div><strong style="color: #374151;">💰 Prix:</strong> <span style="color: #059669; font-weight: 600;">${property.price}</span></div>
            <div><strong style="color: #374151;">📞 Contact:</strong> ${property.contact}</div>
            <div><strong style="color: #374151;">📄 Documents:</strong> ${property.documents.length}</div>
            <div><strong style="color: #374151;">📸 Photos:</strong> ${property.images}</div>
          </div>
          
          <p style="
            color: #6b7280; 
            font-size: 13px; 
            margin: 12px 0; 
            line-height: 1.4;
          ">${property.description}</p>
          
          <div style="
            display: flex; 
            gap: 8px; 
            margin-top: 12px;
          ">
            <button style="
              flex: 1;
              background-color: #059669;
              color: white;
              border: none;
              padding: 8px 12px;
              border-radius: 6px;
              font-size: 12px;
              font-weight: 600;
              cursor: pointer;
              transition: background-color 0.2s;
            " onmouseover="this.style.backgroundColor='#047857'" onmouseout="this.style.backgroundColor='#059669'">
              Voir Détails
            </button>
            <button style="
              flex: 1;
              background-color: #3b82f6;
              color: white;
              border: none;
              padding: 8px 12px;
              border-radius: 6px;
              font-size: 12px;
              font-weight: 600;
              cursor: pointer;
              transition: background-color 0.2s;
            " onmouseover="this.style.backgroundColor='#2563eb'" onmouseout="this.style.backgroundColor='#3b82f6'">
              Contacter
            </button>
          </div>
        </div>
      `

      marker.bindPopup(popupContent, {
        maxWidth: 320,
        className: "custom-popup",
        closeButton: true,
        autoClose: false,
        closeOnEscapeKey: true,
      })

      markersRef.current.push(marker)
    })

    // Fit map to show all markers if there are any
    if (markersRef.current.length > 0) {
      const group = new L.featureGroup(markersRef.current)
      map.fitBounds(group.getBounds().pad(0.1))
    }
  }

  const getFilteredProperties = () => {
    return properties.filter((property) => {
      const matchesSearch =
        searchTerm === "" ||
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.searchKeywords.some((keyword) => keyword.toLowerCase().includes(searchTerm.toLowerCase()))

      const matchesDocStatus =
        selectedDocumentationStatus === "all" || property.documentationStatus === selectedDocumentationStatus

      const matchesUrgency = selectedUrgency === "all" || property.urgency === selectedUrgency

      return matchesSearch && matchesDocStatus && matchesUrgency
    })
  }

  const handleLocationSearch = async () => {
    if (!locationSearch.trim() || !mapInstanceRef.current?.map) return

    const searchQuery = locationSearch.toLowerCase().trim()

    // First, try to find properties that match the location search
    const matchingProperties = properties.filter(
      (property) =>
        property.searchKeywords.some((keyword) => keyword.includes(searchQuery) || searchQuery.includes(keyword)) ||
        property.location.toLowerCase().includes(searchQuery) ||
        property.title.toLowerCase().includes(searchQuery),
    )

    if (matchingProperties.length > 0) {
      // Calculate center point of matching properties
      const avgLat = matchingProperties.reduce((sum, prop) => sum + prop.coordinates[0], 0) / matchingProperties.length
      const avgLng = matchingProperties.reduce((sum, prop) => sum + prop.coordinates[1], 0) / matchingProperties.length

      mapInstanceRef.current.map.setView([avgLat, avgLng], 10)
      setSearchResults(`${matchingProperties.length} propriété(s) trouvée(s) pour "${locationSearch}"`)
      setSearchTerm(locationSearch) // This will filter the markers

      // Update markers to show only matching properties
      const L = (await import("leaflet")).default
      addPropertyMarkers(L, mapInstanceRef.current.map)
      return
    }

    // Try predefined locations
    const locationKey = Object.keys(locationCoordinates).find(
      (key) => searchQuery.includes(key) || key.includes(searchQuery),
    )

    if (locationKey) {
      const coords = locationCoordinates[locationKey]
      mapInstanceRef.current.map.setView(coords, 11)
      setSearchResults(`Localisation trouvée: ${locationKey}`)
      setSearchTerm(locationSearch)
      return
    }

    // Fallback to geocoding API
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationSearch + ", Democratic Republic of Congo")}&limit=1`,
      )
      const data = await response.json()

      if (data && data.length > 0) {
        const { lat, lon } = data[0]
        mapInstanceRef.current.map.setView([Number.parseFloat(lat), Number.parseFloat(lon)], 10)
        setSearchResults(`Localisation trouvée: ${data[0].display_name}`)
        setSearchTerm(locationSearch)
      } else {
        setSearchResults("Aucune localisation trouvée")
      }
    } catch (error) {
      console.error("Erreur de géocodage:", error)
      setSearchResults("Erreur lors de la recherche de localisation")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLocationSearch()
    }
  }

  // Handle search on input change (debounced)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (isLoaded && mapInstanceRef.current?.map) {
        const L = (window as any).L
        if (L) {
          addPropertyMarkers(L, mapInstanceRef.current.map)
        }
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchTerm, selectedDocumentationStatus, selectedUrgency, isLoaded])

  const filteredProperties = getFilteredProperties()

  const mapContainer = (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Location Search */}
        <div className="flex gap-2">
          <Input
            placeholder="Rechercher une localisation (ex: Kolwezi Mutoshi)"
            value={locationSearch}
            onChange={(e) => setLocationSearch(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button onClick={handleLocationSearch} size="sm" className="bg-green-600 hover:bg-green-700">
            <Navigation className="h-4 w-4" />
          </Button>
        </div>

        {/* Property Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Rechercher propriétés..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Documentation Status Filter */}
        <div className="relative z-50">
          <Select value={selectedDocumentationStatus} onValueChange={setSelectedDocumentationStatus}>
            <SelectTrigger>
              <SelectValue placeholder="État documentation" />
            </SelectTrigger>
            <SelectContent className="z-[10000]">
              <SelectItem value="all">Tous les états</SelectItem>
              <SelectItem value="complete">Complet</SelectItem>
              <SelectItem value="incomplete">Incomplet</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Urgency Filter */}
        <div className="relative z-50">
          <Select value={selectedUrgency} onValueChange={setSelectedUrgency}>
            <SelectTrigger>
              <SelectValue placeholder="Urgence" />
            </SelectTrigger>
            <SelectContent className="z-[10000]">
              <SelectItem value="all">Toutes urgences</SelectItem>
              <SelectItem value="low">Faible</SelectItem>
              <SelectItem value="medium">Moyen</SelectItem>
              <SelectItem value="high">Urgent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Search Results */}
      {searchResults && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-blue-800 text-sm flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {searchResults}
          </p>
        </div>
      )}

      {/* Map Controls */}
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <Button
            variant={mapView === "street" ? "default" : "outline"}
            size="sm"
            onClick={() => handleMapViewChange("street")}
          >
            Plan
          </Button>
          <Button
            variant={mapView === "satellite" ? "default" : "outline"}
            size="sm"
            onClick={() => handleMapViewChange("satellite")}
          >
            Satellite
          </Button>
        </div>
        <div className="text-sm text-gray-600 flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {filteredProperties.length} propriété(s) affichée(s)
        </div>
      </div>

      {/* Map Container with proper z-index */}
      <div className="relative">
        <div
          ref={mapRef}
          style={{
            height: "500px",
            width: "100%",
            borderRadius: "0.5rem",
            border: "1px solid #e5e7eb",
            overflow: "hidden",
            zIndex: 1,
          }}
          className="leaflet-container"
        />

        {/* Legend */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border z-[1000] max-w-[200px]">
          <h4 className="font-semibold text-xs mb-2">Légende</h4>
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white shadow flex items-center justify-center text-white font-bold text-[8px]">
                1
              </div>
              <span>Documentation Complète</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-500 border-2 border-white shadow flex items-center justify-center text-white font-bold text-[8px]">
                2
              </div>
              <span>En Attente</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow flex items-center justify-center text-white font-bold text-[8px]">
                3
              </div>
              <span>Documentation Incomplète</span>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for popup z-index */}
      <style jsx global>{`
        .leaflet-popup-pane {
          z-index: 10000 !important;
        }
        .leaflet-popup {
          z-index: 10000 !important;
        }
        .leaflet-popup-content-wrapper {
          z-index: 10000 !important;
        }
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }
        .custom-popup .leaflet-popup-tip {
          background: white;
        }
      `}</style>
    </div>
  )

  const listView = (
    <div className="space-y-4">
      <div className="grid gap-4">
        {filteredProperties.map((property) => (
          <Card key={property.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`
                      w-8 h-8 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white font-bold text-sm
                      ${
                        property.documentationStatus === "complete"
                          ? "bg-green-500"
                          : property.documentationStatus === "incomplete"
                            ? "bg-red-500"
                            : "bg-yellow-500"
                      }
                    `}
                    >
                      {property.id}
                    </div>
                    <h3 className="text-lg font-semibold">{property.title}</h3>
                  </div>
                  <div className="flex gap-2 mb-2">
                    <Badge
                      className={
                        documentationStatusColors[
                          property.documentationStatus as keyof typeof documentationStatusColors
                        ]
                      }
                    >
                      {
                        documentationStatusLabels[
                          property.documentationStatus as keyof typeof documentationStatusLabels
                        ]
                      }
                    </Badge>
                    <Badge className={urgencyColors[property.urgency as keyof typeof urgencyColors]}>
                      {urgencyLabels[property.urgency as keyof typeof urgencyLabels]}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">{property.price}</div>
                  <div className="text-sm text-gray-500">{property.area}</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{property.owner}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{property.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{property.contact}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{property.documents.length} documents</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ImageIcon className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{property.images} photos</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4">{property.description}</p>

              <div className="flex gap-2">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Voir Détails
                </Button>
                <Button size="sm" variant="outline">
                  Contacter
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const analyticsView = (
    <div className="grid gap-6">
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Propriétés</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{properties.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Documentation Complète</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {properties.filter((p) => p.documentationStatus === "complete").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">En Attente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {properties.filter((p) => p.documentationStatus === "pending").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Cas Urgents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {properties.filter((p) => p.urgency === "high").length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Répartition par Statut</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(documentationStatusLabels).map(([status, label]) => {
                const count = properties.filter((p) => p.documentationStatus === status).length
                const percentage = (count / properties.length) * 100
                return (
                  <div key={status} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          status === "complete"
                            ? "bg-green-500"
                            : status === "incomplete"
                              ? "bg-red-500"
                              : "bg-yellow-500"
                        }`}
                      ></div>
                      <span>{label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            status === "complete"
                              ? "bg-green-500"
                              : status === "incomplete"
                                ? "bg-red-500"
                                : "bg-yellow-500"
                          }`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{count}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition par Ville</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(
                properties.reduce(
                  (acc, property) => {
                    const city = property.location.split(",")[0]
                    acc[city] = (acc[city] || 0) + 1
                    return acc
                  },
                  {} as Record<string, number>,
                ),
              ).map(([city, count]) => (
                <div key={city} className="flex justify-between items-center">
                  <span className="text-sm">{city}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-blue-500"
                        style={{ width: `${(count / properties.length) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-6 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  return (
    <Tabs defaultValue="map" value={selectedTab} onValueChange={handleTabChange}>
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="map">Carte Interactive</TabsTrigger>
        <TabsTrigger value="list">Liste Détaillée</TabsTrigger>
        <TabsTrigger value="analytics">Analyses</TabsTrigger>
      </TabsList>

      <TabsContent value="map" className="mt-6">
        {mapContainer}
      </TabsContent>

      <TabsContent value="list" className="mt-6">
        {listView}
      </TabsContent>

      <TabsContent value="analytics" className="mt-6">
        {analyticsView}
      </TabsContent>
    </Tabs>
  )
}
