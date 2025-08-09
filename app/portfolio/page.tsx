"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import PropertyMap from "@/components/property-map"
import { Header } from "@/components/header"
import {
  FileText,
  MapPin,
  Calendar,
  Eye,
  Download,
  AlertCircle,
  CheckCircle,
  Clock,
  Tag,
  Plus,
  Search,
  User,
  Phone,
  Mail,
  MessageCircle,
  TrendingUp,
  Building,
  Home,
  TreePine,
  Factory,
  Bell,
  Settings,
  AlertTriangle,
} from "lucide-react"

interface Document {
  name: string
  status: "verified" | "missing" | "in-review" | "expired"
  agent: string | null
  lastUpdate: string | null
  expiryDate?: string
  priority: "low" | "medium" | "high" | "critical"
}

interface Property {
  id: number
  title: string
  name: string
  location: string
  coordinates: [number, number]
  type: "residential" | "commercial" | "agricultural" | "industrial"
  size: string
  description: string
  documentationStatus: "complete" | "incomplete" | "pending" | "missing-documents" | "agent-assigned" | "in-review"
  urgency: "high" | "medium" | "low" | "critical"
  owner: string
  registrationDate: string
  dateAdded: string
  estimatedValue: string
  value: string
  documents: {
    required: Document[]
    missingCount: number
    verifiedCount: number
    totalRequired: number
  }
  assignedAgent?: {
    name: string
    phone: string
    email: string
    rating: number
    specialization: string
  }
  lastActivity: string
  nextDeadline?: string
  forSale: boolean
  salePrice?: string
  saleDescription?: string
}

const recentActivities = [
  {
    id: 1,
    type: "document_verified",
    property: "Terrain Résidentiel Gombe",
    message: "Titre de Propriété vérifié par Marie Kabila",
    timestamp: "2024-01-15T10:30:00Z",
    agent: "Marie Kabila",
  },
  {
    id: 2,
    type: "document_missing",
    property: "Villa Moderne Mutoshi",
    message: "Plan Cadastral manquant - Action requise",
    timestamp: "2024-01-14T15:45:00Z",
    urgent: true,
  },
  {
    id: 3,
    type: "agent_assigned",
    property: "Plantation de Café",
    message: "Grace Mbuyi assignée pour traiter les documents",
    timestamp: "2024-01-13T09:15:00Z",
    agent: "Grace Mbuyi",
  },
  {
    id: 4,
    type: "deadline_approaching",
    property: "Concession Minière Kolwezi",
    message: "Échéance critique dans 15 jours",
    timestamp: "2024-01-12T14:20:00Z",
    urgent: true,
  },
]

export default function Portfolio() {
  const [properties, setProperties] = useState<Property[]>([
    {
      id: 1,
      title: "Terrain Résidentiel Gombe",
      name: "Terrain Résidentiel Gombe",
      location: "Gombe, Kinshasa",
      coordinates: [-4.3317, 15.3139],
      type: "residential",
      size: "500 m²",
      description: "Terrain bien situé dans le quartier résidentiel de Gombe, proche des commodités.",
      documentationStatus: "complete",
      urgency: "low",
      owner: "Jean Mukendi",
      registrationDate: "2024-01-15",
      dateAdded: "2024-01-15",
      estimatedValue: "45,000 USD",
      value: "45,000 USD",
      documents: {
        required: [
          {
            name: "Titre de Propriété",
            status: "verified",
            agent: "Marie Kabila",
            lastUpdate: "2024-01-15",
            priority: "critical",
          },
          {
            name: "Plan de Bornage",
            status: "verified",
            agent: "Marie Kabila",
            lastUpdate: "2024-01-14",
            priority: "high",
          },
          {
            name: "Quitus Fiscal",
            status: "verified",
            agent: "Marie Kabila",
            lastUpdate: "2024-01-13",
            expiryDate: "2024-12-31",
            priority: "medium",
          },
          {
            name: "Certificat de Propriété",
            status: "verified",
            agent: "Marie Kabila",
            lastUpdate: "2024-01-12",
            priority: "high",
          },
          {
            name: "Autorisation de Construire",
            status: "verified",
            agent: "Marie Kabila",
            lastUpdate: "2024-01-11",
            priority: "medium",
          },
        ],
        missingCount: 0,
        verifiedCount: 5,
        totalRequired: 5,
      },
      assignedAgent: {
        name: "Marie Kabila",
        phone: "+243 81 234 5678",
        email: "marie.kabila@affairefonciere.com",
        rating: 4.9,
        specialization: "Résidentiel",
      },
      lastActivity: "2024-01-15",
      forSale: true,
      salePrice: "42,000 USD",
      saleDescription: "Terrain prêt à construire avec tous les documents en règle. Quartier sécurisé.",
    },
    {
      id: 2,
      title: "Villa Moderne Mutoshi",
      name: "Villa Moderne Mutoshi",
      location: "Kolwezi, Mutoshi Résidentiel",
      coordinates: [-10.7058, 25.4563],
      type: "residential",
      size: "1200 m²",
      description: "Villa moderne avec jardin dans le quartier résidentiel de Mutoshi",
      documentationStatus: "pending",
      urgency: "medium",
      owner: "Société COMEX Ltd",
      registrationDate: "2024-01-10",
      dateAdded: "2024-01-10",
      estimatedValue: "95,000 USD",
      value: "95,000 USD",
      documents: {
        required: [
          {
            name: "Titre de Propriété",
            status: "verified",
            agent: "Paul Nzeza",
            lastUpdate: "2024-01-10",
            priority: "critical",
          },
          { name: "Plan Cadastral", status: "missing", agent: null, lastUpdate: null, priority: "critical" },
          {
            name: "Permis Commercial",
            status: "in-review",
            agent: "Paul Nzeza",
            lastUpdate: "2024-01-08",
            priority: "high",
          },
          { name: "Certificat d'Occupation", status: "missing", agent: null, lastUpdate: null, priority: "high" },
          {
            name: "Quitus Fiscal",
            status: "expired",
            agent: "Paul Nzeza",
            lastUpdate: "2024-01-09",
            expiryDate: "2024-01-31",
            priority: "critical",
          },
        ],
        missingCount: 3,
        verifiedCount: 2,
        totalRequired: 5,
      },
      assignedAgent: {
        name: "Paul Nzeza",
        phone: "+243 82 345 6789",
        email: "paul.nzeza@affairefonciere.com",
        rating: 4.7,
        specialization: "Commercial",
      },
      lastActivity: "2024-01-10",
      nextDeadline: "2024-02-15",
      forSale: false,
    },
    {
      id: 3,
      title: "Plantation de Café",
      name: "Plantation de Café",
      location: "Kisangani, Tshopo",
      coordinates: [0.5167, 25.1833],
      type: "agricultural",
      size: "3.2 hectares",
      description: "Plantation de café productive avec infrastructure existante.",
      documentationStatus: "complete",
      urgency: "low",
      owner: "Coopérative AGRICO",
      registrationDate: "2024-01-08",
      dateAdded: "2024-01-08",
      estimatedValue: "25,000 USD",
      value: "25,000 USD",
      documents: {
        required: [
          {
            name: "Concession Agricole",
            status: "verified",
            agent: "Grace Mbuyi",
            lastUpdate: "2024-01-07",
            priority: "critical",
          },
          {
            name: "Plan d'Exploitation",
            status: "verified",
            agent: "Grace Mbuyi",
            lastUpdate: "2024-01-06",
            priority: "medium",
          },
        ],
        missingCount: 0,
        verifiedCount: 2,
        totalRequired: 2,
      },
      assignedAgent: {
        name: "Grace Mbuyi",
        phone: "+243 83 456 7890",
        email: "grace.mbuyi@affairefonciere.com",
        rating: 4.8,
        specialization: "Agricole",
      },
      lastActivity: "2024-01-07",
      forSale: true,
      salePrice: "23,500 USD",
      saleDescription: "Plantation productive avec infrastructure de traitement incluse.",
    },
  ])

  const [editingProperty, setEditingProperty] = useState<Property | null>(null)
  const [saleForm, setSaleForm] = useState({
    price: "",
    description: "",
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [urgencyFilter, setUrgencyFilter] = useState("all")
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
      case "complete":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending":
      case "in-review":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "incomplete":
      case "missing-documents":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "verified":
      case "complete":
        return "Vérifié"
      case "pending":
      case "in-review":
        return "En Attente"
      case "incomplete":
      case "missing-documents":
        return "Incomplet"
      case "agent-assigned":
        return "Agent Assigné"
      default:
        return status
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
      case "complete":
        return "bg-green-100 text-green-800"
      case "pending":
      case "in-review":
        return "bg-yellow-100 text-yellow-800"
      case "incomplete":
      case "missing-documents":
        return "bg-red-100 text-red-800"
      case "agent-assigned":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPropertyIcon = (type: string) => {
    switch (type) {
      case "residential":
        return <Home className="h-4 w-4 text-blue-600" />
      case "commercial":
        return <Building className="h-4 w-4 text-purple-600" />
      case "agricultural":
        return <TreePine className="h-4 w-4 text-green-600" />
      case "industrial":
        return <Factory className="h-4 w-4 text-orange-600" />
      default:
        return <MapPin className="h-4 w-4 text-gray-600" />
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getDocumentStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "missing":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "in-review":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "expired":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <FileText className="h-4 w-4 text-gray-600" />
    }
  }

  const toggleForSale = (propertyId: number, forSale: boolean, price?: string, description?: string) => {
    setProperties((prev) =>
      prev.map((property) =>
        property.id === propertyId
          ? {
              ...property,
              forSale,
              salePrice: forSale ? price : undefined,
              saleDescription: forSale ? description : undefined,
            }
          : property,
      ),
    )
  }

  const handleSaleSubmit = (property: Property) => {
    if (saleForm.price) {
      toggleForSale(property.id, true, saleForm.price, saleForm.description)
      setSaleForm({ price: "", description: "" })
      setEditingProperty(null)
    }
  }

  const updateSaleInfo = (id: number, salePrice: string, saleDescription: string) => {
    setProperties(
      properties.map((p) => {
        if (p.id === id) {
          return { ...p, salePrice, saleDescription }
        }
        return p
      }),
    )
  }

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.owner.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || property.documentationStatus === statusFilter
    const matchesUrgency = urgencyFilter === "all" || property.urgency === urgencyFilter
    return matchesSearch && matchesStatus && matchesUrgency
  })

  const verifiedCount = properties.filter((p) => p.documentationStatus === "complete").length
  const pendingCount = properties.filter((p) => p.documentationStatus === "pending").length
  const forSaleCount = properties.filter((p) => p.forSale).length
  const totalValue = properties.reduce((sum, p) => {
    const value = Number.parseFloat(p.estimatedValue.replace(/[^0-9.]/g, ""))
    return sum + (isNaN(value) ? 0 : value)
  }, 0)

  const criticalProperties = properties.filter((p) => p.urgency === "critical").length
  const missingDocuments = properties.reduce((sum, p) => sum + p.documents.missingCount, 0)
  const propertiesWithoutAgent = properties.filter((p) => !p.assignedAgent).length

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header with Critical Alerts */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Mon Portefeuille</h1>
              <p className="text-gray-600">Gérez vos propriétés et documents fonciers</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Paramètres
              </Button>
            </div>
          </div>

          {/* Critical Alerts */}
          {criticalProperties > 0 && (
            <Card className="border-red-200 bg-red-50 mb-6">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-red-900">🚨 Action Urgente Requise!</h3>
                    <p className="text-sm text-red-700">
                      {criticalProperties} propriété(s) en situation critique avec {missingDocuments} documents
                      manquants.
                      {propertiesWithoutAgent > 0 && ` ${propertiesWithoutAgent} propriété(s) sans agent assigné.`}
                    </p>
                  </div>
                  <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                    Résoudre Maintenant
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Propriétés</p>
                  <p className="text-2xl font-bold text-gray-900">{properties.length}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Building className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Valeur Estimée</p>
                  <p className="text-2xl font-bold text-gray-900">{totalValue.toLocaleString()} USD</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">En Vente</p>
                  <p className="text-2xl font-bold text-green-600">{forSaleCount}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Tag className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Docs Manquants</p>
                  <p className="text-2xl font-bold text-red-600">{missingDocuments}</p>
                </div>
                <div className="h-12 w-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Sans Agent</p>
                  <p className="text-2xl font-bold text-orange-600">{propertiesWithoutAgent}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <User className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList className="grid w-full max-w-2xl grid-cols-4">
              <TabsTrigger value="overview" className="flex items-center space-x-2">
                <Eye className="h-4 w-4" />
                <span>Vue d'Ensemble</span>
              </TabsTrigger>
              <TabsTrigger value="documents" className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>Documents</span>
              </TabsTrigger>
              <TabsTrigger value="map" className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Carte</span>
              </TabsTrigger>
              <TabsTrigger value="agents" className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>Mes Agents</span>
              </TabsTrigger>
            </TabsList>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Exporter
              </Button>
              <Button className="bg-green-600 hover:bg-green-700" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Ajouter Propriété
              </Button>
            </div>
          </div>

          {/* Overview Tab - Current Portfolio Version */}
          <TabsContent value="overview" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="relative flex-1 min-w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Rechercher par nom, lieu, propriétaire..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="État Documentation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les états</SelectItem>
                      <SelectItem value="missing-documents">Documents Manquants</SelectItem>
                      <SelectItem value="agent-assigned">Agent Assigné</SelectItem>
                      <SelectItem value="in-review">En Révision</SelectItem>
                      <SelectItem value="complete">Complet</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Urgence" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes</SelectItem>
                      <SelectItem value="critical">Critique</SelectItem>
                      <SelectItem value="high">Élevée</SelectItem>
                      <SelectItem value="medium">Moyenne</SelectItem>
                      <SelectItem value="low">Faible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Properties List */}
            <div className="space-y-6">
              {filteredProperties.map((property) => (
                <Card key={property.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(property.documentationStatus)}
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900">{property.title}</h3>
                          <p className="text-sm text-gray-600 flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {property.location}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {property.forSale && <Badge className="bg-orange-100 text-orange-800">En Vente</Badge>}
                        <Badge className={getUrgencyColor(property.urgency)}>
                          {property.urgency === "high" ? "Urgent" : property.urgency === "medium" ? "Moyen" : "Faible"}
                        </Badge>
                        <Badge className={getStatusColor(property.documentationStatus)}>
                          {getStatusText(property.documentationStatus)}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                      <div className="space-y-2">
                        <h4 className="font-medium text-sm text-gray-700">Détails</h4>
                        <div className="text-sm space-y-1">
                          <div>
                            <strong>Type:</strong> {property.type}
                          </div>
                          <div>
                            <strong>Superficie:</strong> {property.size}
                          </div>
                          <div>
                            <strong>Valeur estimée:</strong> {property.estimatedValue}
                          </div>
                          <div>
                            <strong>Ajouté le:</strong> {new Date(property.dateAdded).toLocaleDateString("fr-FR")}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-sm text-gray-700">Description</h4>
                        <p className="text-sm text-gray-600">{property.description}</p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-sm text-gray-700">Vente</h4>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Switch
                              id={`sale-${property.id}`}
                              checked={property.forSale}
                              onCheckedChange={() => toggleForSale(property.id, !property.forSale)}
                            />
                            <Label htmlFor={`sale-${property.id}`} className="text-sm">
                              Mettre en vente
                            </Label>
                          </div>

                          {property.forSale && (
                            <div className="space-y-2">
                              <Input
                                placeholder="Prix de vente (ex: 42,000 USD)"
                                value={property.salePrice || ""}
                                onChange={(e) =>
                                  updateSaleInfo(property.id, e.target.value, property.saleDescription || "")
                                }
                                className="text-sm"
                              />
                              <Textarea
                                placeholder="Description pour la vente..."
                                value={property.saleDescription || ""}
                                onChange={(e) => updateSaleInfo(property.id, property.salePrice || "", e.target.value)}
                                className="text-sm"
                                rows={2}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t">
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Calendar className="h-4 w-4" />
                        <span>Dernière mise à jour: {new Date(property.dateAdded).toLocaleDateString("fr-FR")}</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" onClick={() => setSelectedProperty(property)}>
                          <Eye className="h-4 w-4 mr-2" />
                          Voir Détails
                        </Button>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <FileText className="h-4 w-4 mr-2" />
                          Gérer Documents
                        </Button>
                        {property.assignedAgent ? (
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Contacter Agent
                          </Button>
                        ) : (
                          <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                            <User className="h-4 w-4 mr-2" />
                            Assigner Agent
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestion Centralisée des Documents</CardTitle>
                <CardDescription>
                  Suivez l'état de tous vos documents fonciers et identifiez rapidement les actions nécessaires
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {filteredProperties.map((property) => (
                    <div key={property.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          {getPropertyIcon(property.type)}
                          <h3 className="font-semibold">{property.name}</h3>
                          <Badge className={getUrgencyColor(property.urgency)}>
                            {property.urgency === "critical"
                              ? "Critique"
                              : property.urgency === "high"
                                ? "Élevée"
                                : property.urgency === "medium"
                                  ? "Moyenne"
                                  : "Faible"}
                          </Badge>
                        </div>
                        <div className="text-sm text-gray-600">
                          {property.documents.verifiedCount}/{property.documents.totalRequired} documents vérifiés
                        </div>
                      </div>
                      <div className="grid gap-3">
                        {property.documents.required.map((doc, index) => (
                          <div
                            key={index}
                            className={`flex items-center justify-between p-3 rounded-lg border ${
                              doc.status === "missing" || doc.status === "expired"
                                ? "bg-red-50 border-red-200"
                                : doc.status === "in-review"
                                  ? "bg-yellow-50 border-yellow-200"
                                  : "bg-green-50 border-green-200"
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              {getDocumentStatusIcon(doc.status)}
                              <div>
                                <div className="font-medium">{doc.name}</div>
                                <div className="text-sm text-gray-600">
                                  {doc.agent ? `Agent: ${doc.agent}` : "Aucun agent assigné"}
                                  {doc.lastUpdate &&
                                    ` • Mis à jour: ${new Date(doc.lastUpdate).toLocaleDateString("fr-FR")}`}
                                  {doc.expiryDate &&
                                    ` • Expire: ${new Date(doc.expiryDate).toLocaleDateString("fr-FR")}`}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge
                                className={`text-xs ${
                                  doc.priority === "critical"
                                    ? "bg-red-100 text-red-800"
                                    : doc.priority === "high"
                                      ? "bg-orange-100 text-orange-800"
                                      : doc.priority === "medium"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-green-100 text-green-800"
                                }`}
                              >
                                {doc.priority === "critical"
                                  ? "Critique"
                                  : doc.priority === "high"
                                    ? "Important"
                                    : doc.priority === "medium"
                                      ? "Normal"
                                      : "Faible"}
                              </Badge>
                              {(doc.status === "missing" || doc.status === "expired") && (
                                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                  Demander
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Map View */}
          <TabsContent value="map" className="space-y-6">
            <PropertyMap />
          </TabsContent>

          {/* Agents Tab */}
          <TabsContent value="agents" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Active Agents */}
              <Card>
                <CardHeader>
                  <CardTitle>Mes Agents Actifs</CardTitle>
                  <CardDescription>Agents travaillant actuellement sur vos propriétés</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Array.from(
                      new Set(properties.filter((p) => p.assignedAgent).map((p) => p.assignedAgent!.name)),
                    ).map((agentName) => {
                      const agent = properties.find((p) => p.assignedAgent?.name === agentName)?.assignedAgent!
                      const propertiesCount = properties.filter((p) => p.assignedAgent?.name === agentName).length
                      const totalMissingDocs = properties
                        .filter((p) => p.assignedAgent?.name === agentName)
                        .reduce((sum, p) => sum + p.documents.missingCount, 0)
                      return (
                        <div key={agentName} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h4 className="font-semibold">{agent.name}</h4>
                              <p className="text-sm text-gray-600">{agent.specialization}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-medium">⭐ {agent.rating}/5.0</div>
                              <div className="text-xs text-gray-600">{propertiesCount} propriété(s)</div>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                            <div>
                              <Phone className="h-3 w-3 inline mr-1" />
                              {agent.phone}
                            </div>
                            <div>
                              <Mail className="h-3 w-3 inline mr-1" />
                              {agent.email}
                            </div>
                          </div>
                          {totalMissingDocs > 0 && (
                            <div className="bg-red-50 border border-red-200 rounded p-2 mb-3">
                              <div className="text-sm text-red-700">
                                <AlertTriangle className="h-3 w-3 inline mr-1" />
                                {totalMissingDocs} document(s) manquant(s) à traiter
                              </div>
                            </div>
                          )}
                          <div className="flex space-x-2">
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                              <MessageCircle className="h-3 w-3 mr-1" />
                              Contacter
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3 mr-1" />
                              Voir Profil
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Activité Récente</CardTitle>
                  <CardDescription>Dernières actions sur vos propriétés</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div
                        key={activity.id}
                        className={`border-l-4 pl-4 py-2 ${
                          activity.urgent ? "border-red-500 bg-red-50" : "border-blue-500 bg-blue-50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">{activity.property}</span>
                          <span className="text-xs text-gray-500">
                            {new Date(activity.timestamp).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{activity.message}</p>
                        {activity.agent && <p className="text-xs text-gray-600 mt-1">Par: {activity.agent}</p>}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Property Detail Modal */}
        {selectedProperty && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getPropertyIcon(selectedProperty.type)}
                    <div>
                      <CardTitle>{selectedProperty.name}</CardTitle>
                      <CardDescription>{selectedProperty.location}</CardDescription>
                    </div>
                  </div>
                  <Button variant="ghost" onClick={() => setSelectedProperty(null)}>
                    ✕
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Informations Générales</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong>Propriétaire:</strong> {selectedProperty.owner}
                      </div>
                      <div>
                        <strong>Superficie:</strong> {selectedProperty.size}
                      </div>
                      <div>
                        <strong>Valeur estimée:</strong> {selectedProperty.estimatedValue}
                      </div>
                      <div>
                        <strong>Date d'enregistrement:</strong>{" "}
                        {new Date(selectedProperty.registrationDate).toLocaleDateString("fr-FR")}
                      </div>
                      <div>
                        <strong>Dernière activité:</strong>{" "}
                        {new Date(selectedProperty.lastActivity).toLocaleDateString("fr-FR")}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">État des Documents</h4>
                    <div className="space-y-2">
                      {selectedProperty.documents.required.map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-2 border rounded">
                          <div className="flex items-center space-x-2">
                            {getDocumentStatusIcon(doc.status)}
                            <span className="text-sm">{doc.name}</span>
                          </div>
                          <Badge
                            className={`text-xs ${
                              doc.status === "verified"
                                ? "bg-green-100 text-green-800"
                                : doc.status === "missing"
                                  ? "bg-red-100 text-red-800"
                                  : doc.status === "in-review"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-red-100 text-red-800"
                            }`}
                          >
                            {doc.status === "verified"
                              ? "Vérifié"
                              : doc.status === "missing"
                                ? "Manquant"
                                : doc.status === "in-review"
                                  ? "En révision"
                                  : "Expiré"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex justify-end space-x-3">
                  <Button variant="outline" onClick={() => setSelectedProperty(null)}>
                    Fermer
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">Gérer Documents</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
