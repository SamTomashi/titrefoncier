"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MapPin, Phone, Mail, Filter, Search, Shield, Users } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/header"

const agents = [
  {
    id: 1,
    name: "Marie Kabila",
    rating: 4.9,
    reviews: 127,
    location: "Kinshasa, RDC",
    specialties: ["Résidentiel", "Commercial"],
    experience: "8 ans",
    phone: "+243 81 234 5678",
    email: "marie.kabila@affairefonciere.com",
    verified: true,
    completedCases: 450,
    responseTime: "< 2 heures",
  },
  {
    id: 2,
    name: "Jean-Baptiste Mukendi",
    rating: 4.8,
    reviews: 89,
    location: "Lubumbashi, RDC",
    specialties: ["Agricole", "Industriel"],
    experience: "12 ans",
    phone: "+243 82 345 6789",
    email: "jb.mukendi@affairefonciere.com",
    verified: true,
    completedCases: 320,
    responseTime: "< 1 heure",
  },
  {
    id: 3,
    name: "Grace Mbuyi",
    rating: 4.7,
    reviews: 156,
    location: "Goma, RDC",
    specialties: ["Résidentiel", "Documentation Légale"],
    experience: "6 ans",
    phone: "+243 83 456 7890",
    email: "grace.mbuyi@affairefonciere.com",
    verified: true,
    completedCases: 280,
    responseTime: "< 3 heures",
  },
  {
    id: 4,
    name: "David Tshisekedi",
    rating: 4.9,
    reviews: 203,
    location: "Mbuji-Mayi, RDC",
    specialties: ["Commercial", "Arpentage"],
    experience: "15 ans",
    phone: "+243 84 567 8901",
    email: "david.tshisekedi@affairefonciere.com",
    verified: true,
    completedCases: 520,
    responseTime: "< 1 heure",
  },
]

export default function AgentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [specialtyFilter, setSpecialtyFilter] = useState("")

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLocation = !locationFilter || agent.location.includes(locationFilter)
    const matchesSpecialty = !specialtyFilter || agent.specialties.includes(specialtyFilter)

    return matchesSearch && matchesLocation && matchesSpecialty
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Ad Space - Top Banner */}
      <div className="bg-blue-50 border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="bg-white rounded-lg border-2 border-dashed border-blue-300 p-4 text-center">
            <p className="text-sm text-blue-600 font-medium">
              🏢 Publicité - Cabinet Juridique Spécialisé en Droit Foncier
            </p>
            <p className="text-xs text-blue-500">Expertise légale pour vos transactions foncières en RDC</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Trouver des Agents Fonciers Certifiés</h1>
              <p className="text-xl text-gray-600">
                Connectez-vous avec des professionnels vérifiés pour vous aider avec vos besoins de documentation
                foncière en RDC.
              </p>
            </div>
            <Link href="/agents/register">
              <Button className="bg-green-600 hover:bg-green-700 mt-4 md:mt-0">
                <Users className="mr-2 h-4 w-4" />
                Devenir Agent Partenaire
              </Button>
            </Link>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher agents ou villes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Localisation" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les Villes</SelectItem>
                <SelectItem value="Kinshasa">Kinshasa</SelectItem>
                <SelectItem value="Lubumbashi">Lubumbashi</SelectItem>
                <SelectItem value="Goma">Goma</SelectItem>
                <SelectItem value="Mbuji-Mayi">Mbuji-Mayi</SelectItem>
              </SelectContent>
            </Select>
            <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Spécialité" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes Spécialités</SelectItem>
                <SelectItem value="Résidentiel">Résidentiel</SelectItem>
                <SelectItem value="Commercial">Commercial</SelectItem>
                <SelectItem value="Agricole">Agricole</SelectItem>
                <SelectItem value="Industriel">Industriel</SelectItem>
              </SelectContent>
            </Select>
            <Button className="bg-green-600 hover:bg-green-700">
              <Filter className="mr-2 h-4 w-4" />
              Appliquer Filtres
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Affichage de {filteredAgents.length} sur {agents.length} agents
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Agents Grid */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredAgents.map((agent) => (
                <Card key={agent.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{agent.name}</h3>
                          {agent.verified && (
                            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                              <Shield className="w-3 h-3 mr-1" />
                              Vérifié
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-1 mb-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(agent.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm font-medium">{agent.rating}</span>
                          <span className="text-sm text-gray-500">({agent.reviews} avis)</span>
                        </div>
                        <div className="flex items-center text-gray-600 mb-2">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span className="text-sm">{agent.location}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Spécialités</h4>
                        <div className="flex flex-wrap gap-2">
                          {agent.specialties.map((specialty) => (
                            <Badge key={specialty} variant="secondary" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Expérience:</span>
                          <p className="font-medium">{agent.experience}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Dossiers:</span>
                          <p className="font-medium">{agent.completedCases}+</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Réponse:</span>
                          <p className="font-medium">{agent.responseTime}</p>
                        </div>
                      </div>

                      <div className="space-y-2 pt-4 border-t">
                        <div className="flex items-center text-sm text-gray-600">
                          <Phone className="w-4 h-4 mr-2" />
                          {agent.phone}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Mail className="w-4 h-4 mr-2" />
                          {agent.email}
                        </div>
                      </div>

                      <div className="flex space-x-2 pt-4">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700">Contacter Agent</Button>
                        <Link href={`/agents/${agent.id}`}>
                          <Button variant="outline" className="flex-1">
                            Voir Profil
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Ad Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-24">
              {/* Ad Space 1 */}
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600 mb-3">🏦 Publicité</p>
                    <div className="bg-blue-50 border-2 border-dashed border-blue-300 rounded p-4">
                      <p className="text-sm font-medium text-blue-700">Banque Commerciale du Congo</p>
                      <p className="text-xs text-blue-600 mt-1">Crédit Immobilier à taux préférentiel</p>
                      <Button size="sm" className="mt-3 bg-blue-600 hover:bg-blue-700">
                        En Savoir Plus
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Ad Space 2 */}
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600 mb-3">📋 Publicité</p>
                    <div className="bg-green-50 border-2 border-dashed border-green-300 rounded p-4">
                      <p className="text-sm font-medium text-green-700">Notaire Certifié</p>
                      <p className="text-xs text-green-600 mt-1">Authentification de documents</p>
                      <Button size="sm" variant="outline" className="mt-3">
                        Contacter
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Ad Space 3 */}
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600 mb-3">🛡️ Publicité</p>
                    <div className="bg-yellow-50 border-2 border-dashed border-yellow-300 rounded p-4">
                      <p className="text-sm font-medium text-yellow-700">Assurance Foncière</p>
                      <p className="text-xs text-yellow-600 mt-1">Protection de vos biens immobiliers</p>
                      <Button size="sm" variant="outline" className="mt-3">
                        Devis Gratuit
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* No Results */}
        {filteredAgents.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Users className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">Aucun agent trouvé</h3>
            <p className="text-gray-600">Essayez d'ajuster vos critères de recherche ou filtres.</p>
          </div>
        )}

        {/* Call to Action for Agents */}
        <Card className="mt-12 bg-gradient-to-r from-green-600 to-blue-600 text-white">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Vous êtes un Agent Foncier ?</h2>
            <p className="text-lg mb-6 opacity-90">
              Rejoignez notre réseau d'agents certifiés et développez votre clientèle
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/agents/register">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                  <Users className="mr-2 h-5 w-5" />
                  S'inscrire comme Agent
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-green-600"
              >
                En Savoir Plus
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
