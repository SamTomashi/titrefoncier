"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import "leaflet/dist/leaflet.css"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Search } from "lucide-react"
import L from "leaflet"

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

interface MarketplaceMapProps {
  properties: PropertyForSale[]
}

export default function MarketplaceMap({ properties }: MarketplaceMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const [locationSearch, setLocationSearch] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState<PropertyForSale | null>(null)
  const [favorites, setFavorites] = useState<number[]>([])

  // Predefined locations for major DRC cities
  const predefinedLocations = [
    { name: "Kinshasa", coordinates: [-4.3317, 15.3139] as [number, number] },
    { name: "Lubumbashi", coordinates: [-11.6792, 27.5069] as [number, number] },
    { name: "Kolwezi", coordinates: [-10.7167, 25.4667] as [number, number] },
    { name: "Kisangani", coordinates: [0.5167, 25.2] as [number, number] },
    { name: "Bukavu", coordinates: [-2.5167, 28.85] as [number, number] },
    { name: "Goma", coordinates: [-1.6792, 29.2228] as [number, number] },
    { name: "Likasi", coordinates: [-10.9833, 26.7333] as [number, number] },
  ]

  useEffect(() => {
    if (typeof window !== "undefined" && mapRef.current && !isLoaded) {
      // Fix for default markers
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      })

      // Initialize map
      const map = L.map(mapRef.current!).setView([-4.3317, 15.3139], 6)

      // Add tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map)

      mapInstanceRef.current = map
      setIsLoaded(true)

      // Add custom CSS for popups
      const style = document.createElement("style")
      style.textContent = `
        .leaflet-popup {
          z-index: 10000 !important;
        }
        .leaflet-popup-pane {
          z-index: 10000 !important;
        }
        .custom-sale-marker {
          background: linear-gradient(135deg, #16a34a, #22c55e);
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 4px 8px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: white;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .custom-sale-marker:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 12px rgba(0,0,0,0.4);
        }
      `
      document.head.appendChild(style)

      // Add properties to map
      updateMapMarkers(L, map)
    }
  }, [isLoaded])

  useEffect(() => {
    if (isLoaded && mapInstanceRef.current) {
      updateMapMarkers(L, mapInstanceRef.current)
    }
  }, [properties, isLoaded])

  const updateMapMarkers = (L: any, map: any) => {
    // Clear existing markers
    markersRef.current.forEach((marker) => map.removeLayer(marker))
    markersRef.current = []

    // Add new markers
    properties.forEach((property) => {
      // Create custom marker
      const markerElement = document.createElement("div")
      markerElement.className = "custom-sale-marker"
      markerElement.style.width = "32px"
      markerElement.style.height = "32px"
      markerElement.innerHTML = `💰${property.id}`

      const customIcon = L.divIcon({
        html: markerElement.outerHTML,
        className: "custom-div-icon",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
      })

      const marker = L.marker(property.coordinates, { icon: customIcon })

      // Create popup content with proper price display
      const popupContent = `
        <div style="min-width: 280px; font-family: system-ui;">
          <div style="margin-bottom: 12px;">
            <h3 style="margin: 0 0 4px 0; font-size: 16px; font-weight: 600; color: #1f2937;">${property.title}</h3>
            <div style="display: flex; align-items: center; color: #6b7280; font-size: 14px; margin-bottom: 8px;">
              <span style="margin-right: 4px;">📍</span>
              ${property.location}
            </div>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
              <span style="background: ${property.status === "verified" ? "#dcfce7" : "#fef3c7"}; color: ${property.status === "verified" ? "#166534" : "#92400e"}; padding: 2px 8px; border-radius: 12px; font-size: 12px; font-weight: 500;">
                ${property.status === "verified" ? "✓ Vérifié" : "⏳ En attente"}
              </span>
              <span style="background: #f3f4f6; color: #374151; padding: 2px 8px; border-radius: 12px; font-size: 12px; font-weight: 500;">
                ${property.type}
              </span>
            </div>
          </div>
          
          <div style="background: #f9fafb; padding: 12px; border-radius: 8px; margin-bottom: 12px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 14px;">
              <div>
                <span style="color: #6b7280;">Prix:</span>
                <div style="font-weight: 600; color: #16a34a; font-size: 16px;">${property.price}</div>
              </div>
              <div>
                <span style="color: #6b7280;">Superficie:</span>
                <div style="font-weight: 500;">${property.size}</div>
              </div>
            </div>
          </div>

          <div style="margin-bottom: 12px;">
            <p style="margin: 0; font-size: 14px; color: #4b5563; line-height: 1.4;">
              ${property.description}
            </p>
          </div>

          <div style="margin-bottom: 12px;">
            <div style="font-size: 12px; color: #6b7280; margin-bottom: 4px;">Caractéristiques:</div>
            <div style="display: flex; flex-wrap: wrap; gap: 4px;">
              ${property.features
                .slice(0, 4)
                .map(
                  (feature) =>
                    `<span style="background: #e5e7eb; color: #374151; padding: 2px 6px; border-radius: 4px; font-size: 11px;">${feature}</span>`,
                )
                .join("")}
            </div>
          </div>

          <div style="border-top: 1px solid #e5e7eb; padding-top: 12px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-size: 14px;">👤</span>
                <span style="font-weight: 500; font-size: 14px;">${property.owner.name}</span>
              </div>
              <div style="display: flex; gap: 4px;">
                <a href="tel:${property.owner.phone}" style="background: #f3f4f6; padding: 4px 8px; border-radius: 4px; text-decoration: none; font-size: 12px;">📞</a>
                <a href="mailto:${property.owner.email}" style="background: #f3f4f6; padding: 4px 8px; border-radius: 4px; text-decoration: none; font-size: 12px;">✉️</a>
              </div>
            </div>
            <button style="width: 100%; background: #16a34a; color: white; border: none; padding: 8px 16px; border-radius: 6px; font-weight: 500; font-size: 14px; cursor: pointer;" 
                    onmouseover="this.style.background='#15803d'" 
                    onmouseout="this.style.background='#16a34a'">
              Contacter Vendeur
            </button>
          </div>
        </div>
      `

      marker.bindPopup(popupContent, {
        maxWidth: 300,
        className: "custom-popup",
      })

      marker.addTo(map)
      markersRef.current.push(marker)
    })

    // Fit map to show all markers if there are any
    if (properties.length > 0) {
      const group = new L.featureGroup(markersRef.current)
      map.fitBounds(group.getBounds().pad(0.1))
    }
  }

  const searchLocation = async () => {
    if (!locationSearch.trim() || !mapInstanceRef.current) return

    // Check predefined locations first
    const predefined = predefinedLocations.find((loc) => loc.name.toLowerCase().includes(locationSearch.toLowerCase()))

    if (predefined) {
      mapInstanceRef.current.setView(predefined.coordinates, 10)
      return
    }

    // Fallback to geocoding
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationSearch + ", Democratic Republic of Congo")}&limit=1`,
      )
      const data = await response.json()

      if (data && data.length > 0) {
        const { lat, lon } = data[0]
        mapInstanceRef.current.setView([Number.parseFloat(lat), Number.parseFloat(lon)], 10)
      }
    } catch (error) {
      console.error("Geocoding error:", error)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      searchLocation()
    }
  }

  const toggleFavorite = (propertyId: number) => {
    setFavorites((prev) => (prev.includes(propertyId) ? prev.filter((id) => id !== propertyId) : [...prev, propertyId]))
  }

  return (
    <div className="space-y-4">
      {/* Location Search */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher une ville (ex: Kinshasa, Lubumbashi...)"
            value={locationSearch}
            onChange={(e) => setLocationSearch(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10"
          />
        </div>
        <Button onClick={searchLocation} className="bg-green-600 hover:bg-green-700">
          <MapPin className="h-4 w-4 mr-2" />
          Localiser
        </Button>
      </div>

      {/* Map Container */}
      <div className="relative">
        <div ref={mapRef} className="h-[500px] w-full rounded-lg border" style={{ zIndex: 1 }} />

        {/* Legend */}
        <Card className="absolute top-4 right-4 z-[1000] bg-white/95 backdrop-blur">
          <CardContent className="p-3">
            <div className="text-sm font-medium mb-2">Légende</div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-600 to-green-500 flex items-center justify-center text-white font-bold text-xs">
                  💰1
                </div>
                <span>Propriété à vendre</span>
              </div>
              <div className="text-xs text-muted-foreground">Cliquez sur un marqueur pour plus de détails</div>
            </div>
          </CardContent>
        </Card>

        {/* Loading overlay */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse rounded-lg flex items-center justify-center">
            <div className="text-muted-foreground">Chargement de la carte...</div>
          </div>
        )}
      </div>

      {/* Properties Summary */}
      <div className="text-sm text-muted-foreground">
        {properties.length} propriété{properties.length !== 1 ? "s" : ""} affichée{properties.length !== 1 ? "s" : ""}{" "}
        sur la carte
      </div>

      {/* Selected Property Details */}
      {selectedProperty && (
        <Card className="border-green-200">
          <CardContent className="p-4">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Property Image */}
              <div className="relative">
                <img
                  src="/placeholder.svg"
                  alt={selectedProperty.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute top-3 left-3">
                  <div
                    style={{
                      background: "#f3f4f6",
                      color: "#374151",
                      padding: "2px 8px",
                      borderRadius: "12px",
                      fontSize: "12px",
                      fontWeight: "500",
                    }}
                  >
                    {selectedProperty.type}
                  </div>
                </div>
                <div className="absolute top-3 right-3 flex space-x-2">
                  <button
                    size="sm"
                    className="bg-white/80 hover:bg-white"
                    onClick={() => toggleFavorite(selectedProperty.id)}
                  >
                    <div
                      className={`h-4 w-4 ${favorites.includes(selectedProperty.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                    >
                      ❤️
                    </div>
                  </button>
                  <button size="sm" className="bg-white/80 hover:bg-white">
                    <div className="h-4 w-4 text-gray-600">🔗</div>
                  </button>
                </div>
                <div className="absolute bottom-3 left-3">
                  <div className="bg-green-600 text-white px-3 py-1 rounded text-lg font-bold">
                    {selectedProperty.price}
                  </div>
                </div>
              </div>

              {/* Property Details */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Détails de la Propriété</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Superficie:</strong> {selectedProperty.size}
                    </div>
                    <div>
                      <strong>Type:</strong> {selectedProperty.type}
                    </div>
                    <div>
                      <strong>Statut:</strong>{" "}
                      <div
                        style={{
                          background: selectedProperty.status === "verified" ? "#dcfce7" : "#fef3c7",
                          color: selectedProperty.status === "verified" ? "#166534" : "#92400e",
                          padding: "2px 8px",
                          borderRadius: "12px",
                          fontSize: "12px",
                          fontWeight: "500",
                        }}
                      >
                        {selectedProperty.status === "verified" ? "✓ Vérifié" : "⏳ En attente"}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-sm text-gray-600">{selectedProperty.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Caractéristiques</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedProperty.features.map((feature, index) => (
                      <div
                        key={index}
                        style={{
                          background: "#e5e7eb",
                          color: "#374151",
                          padding: "2px 6px",
                          borderRadius: "4px",
                          fontSize: "11px",
                        }}
                      >
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Owner Information */}
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-2">Propriétaire</h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <div className="h-5 w-5 text-gray-600">👤</div>
                      </div>
                      <div>
                        <div className="font-medium text-sm flex items-center space-x-2">
                          <span>{selectedProperty.owner.name}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-xs text-gray-600">
                          <div className="h-3 w-3 text-yellow-500 fill-current">⭐</div>
                          <span>{selectedProperty.images} étoiles</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 pt-4">
                  <button className="flex-1 bg-green-600 hover:bg-green-700">
                    <div className="h-4 w-4 mr-2 text-white">📞</div>
                    Contacter Vendeur
                  </button>
                  <button variant="outline" className="flex-1 bg-transparent">
                    <div className="h-4 w-4 mr-2 text-gray-600">📝</div>
                    Message
                  </button>
                </div>

                {/* Property Stats */}
                <div className="flex justify-between text-xs text-gray-500 pt-2 border-t">
                  <div className="flex items-center space-x-1">
                    <div className="h-3 w-3 text-gray-600">👀</div>
                    <span>{selectedProperty.images} vues</span>
                  </div>
                  <div>Publié le {new Date(selectedProperty.dateAdded).toLocaleDateString("fr-FR")}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
