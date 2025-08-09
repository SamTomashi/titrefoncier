"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  Star,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Calendar,
  CheckCircle,
  Award,
  Clock,
  Send,
  ThumbsUp,
  FileText,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"

// Mock agent data - in real app, this would come from API
const agentData = {
  id: 1,
  name: "Marie Kabila",
  title: "Agent Foncier Certifié",
  rating: 4.9,
  reviews: 127,
  location: "Kinshasa, RDC",
  specialties: ["Résidentiel", "Commercial", "Documentation Légale"],
  experience: "8 ans",
  phone: "+243 81 234 5678",
  whatsapp: "+243 81 234 5678",
  email: "marie.kabila@affairefonciere.com",
  verified: true,
  premium: true,
  completedCases: 450,
  responseTime: "< 2 heures",
  languages: ["Français", "Lingala", "Anglais"],
  licenseNumber: "AF-2016-001234",
  joinDate: "2016-03-15",
  bio: "Agent foncier expérimentée avec plus de 8 ans d'expertise dans le secteur immobilier congolais. Spécialisée dans les transactions résidentielles et commerciales, je vous accompagne dans tous vos projets fonciers avec professionnalisme et transparence. Diplômée en Droit Foncier de l'Université de Kinshasa, je maîtrise parfaitement la réglementation congolaise et les procédures administratives.",
  achievements: [
    "Certifiée Agent Foncier Professionnel (2016)",
    "Plus de 450 dossiers traités avec succès",
    "Spécialiste en résolution de contentieux fonciers",
    "Membre de l'Association des Agents Fonciers du Congo",
  ],
  services: [
    "Vérification et authentification de documents",
    "Accompagnement dans les procédures d'acquisition",
    "Résolution de contentieux fonciers",
    "Évaluation de propriétés",
    "Conseil juridique en droit foncier",
  ],
  portfolio: [
    {
      title: "Complexe Résidentiel Gombe",
      description: "Accompagnement complet pour l'acquisition de 50 parcelles résidentielles",
      year: "2023",
    },
    {
      title: "Centre Commercial Limete",
      description: "Régularisation foncière et obtention des autorisations",
      year: "2022",
    },
    {
      title: "Projet Agricole Bandundu",
      description: "Obtention de concession agricole de 100 hectares",
      year: "2021",
    },
  ],
}

const mockReviews = [
  {
    id: 1,
    clientName: "Jean-Baptiste M.",
    rating: 5,
    date: "2024-01-10",
    comment:
      "Excellente professionnelle ! Marie m'a aidé à régulariser mes documents fonciers en un temps record. Très réactive et compétente.",
    verified: true,
  },
  {
    id: 2,
    clientName: "Grace N.",
    rating: 5,
    date: "2024-01-05",
    comment:
      "Service impeccable. Elle connaît parfaitement les procédures et m'a évité de nombreux déplacements inutiles. Je recommande vivement !",
    verified: true,
  },
  {
    id: 3,
    clientName: "David K.",
    rating: 4,
    date: "2023-12-28",
    comment:
      "Très professionnelle et disponible. Le seul bémol est le délai qui était un peu plus long que prévu, mais le résultat est parfait.",
    verified: true,
  },
  {
    id: 4,
    clientName: "Sarah L.",
    rating: 5,
    date: "2023-12-20",
    comment:
      "Marie est une experte dans son domaine. Elle m'a accompagnée dans l'achat de ma première maison et tout s'est parfaitement déroulé.",
    verified: true,
  },
]

const verificationPackages = [
  {
    id: "basic",
    name: "Vérification Basique",
    price: "25 USD",
    duration: "3-5 jours",
    features: ["Vérification d'authenticité", "Contrôle des signatures", "Rapport de base", "Support par email"],
  },
  {
    id: "premium",
    name: "Vérification Premium",
    price: "50 USD",
    duration: "1-2 jours",
    features: [
      "Tout du package Basique",
      "Vérification croisée avec registres officiels",
      "Rapport détaillé avec recommandations",
      "Support téléphonique",
      "Garantie de conformité",
    ],
  },
  {
    id: "comprehensive",
    name: "Vérification Complète",
    price: "100 USD",
    duration: "24-48 heures",
    features: [
      "Tout du package Premium",
      "Visite sur site si nécessaire",
      "Rapport juridique complet",
      "Consultation téléphonique incluse",
      "Garantie légale 6 mois",
    ],
  },
]

export default function AgentProfilePage() {
  const params = useParams()
  const [showContactForm, setShowContactForm] = useState(false)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [contactMessage, setContactMessage] = useState("")
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: "",
    projectType: "",
  })

  const [showVerificationRequest, setShowVerificationRequest] = useState(false)
  const [verificationData, setVerificationData] = useState({
    documentType: "",
    urgency: "standard",
    package: "basic",
    files: [] as File[],
    description: "",
  })

  const handleContactSubmit = () => {
    // Handle contact form submission
    alert("Message envoyé avec succès!")
    setShowContactForm(false)
    setContactMessage("")
  }

  const handleReviewSubmit = () => {
    // Handle review submission
    alert("Avis soumis avec succès!")
    setShowReviewForm(false)
    setReviewData({ rating: 5, comment: "", projectType: "" })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <div className="mb-6">
            <Link href="/agents">
              <Button variant="outline" size="sm">
                ← Retour aux Agents
              </Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Profile */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header */}
              <Card>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                    <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                      {agentData.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h1 className="text-3xl font-bold text-gray-900">{agentData.name}</h1>
                        {agentData.verified && (
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            <Shield className="w-3 h-3 mr-1" />
                            Vérifié
                          </Badge>
                        )}
                        {agentData.premium && (
                          <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">
                            <Award className="w-3 h-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                      </div>

                      <p className="text-lg text-gray-600 mb-3">{agentData.title}</p>

                      <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${
                                i < Math.floor(agentData.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="ml-2 font-medium">{agentData.rating}</span>
                          <span className="text-gray-500">({agentData.reviews} avis)</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {agentData.location}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {agentData.experience} d'expérience
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          Répond en {agentData.responseTime}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {agentData.specialties.map((specialty) => (
                          <Badge key={specialty} variant="secondary">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* About */}
              <Card>
                <CardHeader>
                  <CardTitle>À Propos</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-6">{agentData.bio}</p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Langues Parlées</h4>
                      <div className="flex flex-wrap gap-2">
                        {agentData.languages.map((language) => (
                          <Badge key={language} variant="outline">
                            {language}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Informations Professionnelles</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Licence N°:</span>
                          <span className="font-medium">{agentData.licenseNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Membre depuis:</span>
                          <span className="font-medium">
                            {new Date(agentData.joinDate).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Dossiers traités:</span>
                          <span className="font-medium">{agentData.completedCases}+</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Services */}
              <Card>
                <CardHeader>
                  <CardTitle>Services Proposés</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-3">
                    {agentData.services.map((service, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="text-sm">{service}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Portfolio */}
              <Card>
                <CardHeader>
                  <CardTitle>Réalisations Récentes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {agentData.portfolio.map((project, index) => (
                      <div key={index} className="border-l-4 border-green-500 pl-4">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-gray-900">{project.title}</h4>
                          <Badge variant="outline">{project.year}</Badge>
                        </div>
                        <p className="text-sm text-gray-600">{project.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Reviews */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Avis Clients ({mockReviews.length})</CardTitle>
                    <Button
                      onClick={() => setShowReviewForm(true)}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <ThumbsUp className="w-4 h-4 mr-2" />
                      Laisser un Avis
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {mockReviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-100 pb-6 last:border-b-0">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-sm font-medium">
                              {review.clientName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{review.clientName}</span>
                                {review.verified && (
                                  <Badge className="bg-blue-100 text-blue-800 text-xs">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Vérifié
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${
                                        i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-sm text-gray-500">
                                  {new Date(review.date).toLocaleDateString("fr-FR")}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700 ml-13">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Contacter {agentData.name.split(" ")[0]}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <a
                      href={`tel:${agentData.phone}`}
                      className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Phone className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">Téléphone</p>
                        <p className="text-sm text-gray-600">{agentData.phone}</p>
                      </div>
                    </a>

                    <a
                      href={`https://wa.me/${agentData.whatsapp.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">WhatsApp</p>
                        <p className="text-sm text-gray-600">Message direct</p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${agentData.email}`}
                      className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Mail className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-gray-600">{agentData.email}</p>
                      </div>
                    </a>
                  </div>

                  <Button onClick={() => setShowContactForm(true)} className="w-full bg-green-600 hover:bg-green-700">
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer un Message
                  </Button>
                  <div className="border-t pt-4 mt-4">
                    <Button
                      onClick={() => setShowVerificationRequest(true)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Shield className="w-4 h-4 mr-2" />
                      Demander Vérification Document
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Stats Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Statistiques</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Taux de Réussite</span>
                      <span className="font-bold text-green-600">98%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Clients Satisfaits</span>
                      <span className="font-bold">{agentData.completedCases}+</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Temps de Réponse</span>
                      <span className="font-bold">{agentData.responseTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Note Moyenne</span>
                      <span className="font-bold">{agentData.rating}/5</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Ad Space */}
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600 mb-3">🏦 Publicité</p>
                    <div className="bg-blue-50 border-2 border-dashed border-blue-300 rounded p-4">
                      <p className="text-sm font-medium text-blue-700">Assurance Foncière</p>
                      <p className="text-xs text-blue-600 mt-1">Protégez vos investissements</p>
                      <Button size="sm" className="mt-3 bg-blue-600 hover:bg-blue-700">
                        En Savoir Plus
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Contacter {agentData.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Décrivez votre projet ou vos besoins..."
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                rows={4}
              />
              <div className="flex space-x-3">
                <Button
                  onClick={handleContactSubmit}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  disabled={!contactMessage.trim()}
                >
                  Envoyer
                </Button>
                <Button variant="outline" onClick={() => setShowContactForm(false)} className="flex-1">
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Review Form Modal */}
      {showReviewForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Laisser un Avis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Note</label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-6 h-6 cursor-pointer ${
                        star <= reviewData.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                      onClick={() => setReviewData((prev) => ({ ...prev, rating: star }))}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Type de Projet</label>
                <Select
                  value={reviewData.projectType}
                  onValueChange={(value) => setReviewData((prev) => ({ ...prev, projectType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez le type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residential">Résidentiel</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="agricultural">Agricole</SelectItem>
                    <SelectItem value="legal">Documentation Légale</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Textarea
                placeholder="Partagez votre expérience avec cet agent..."
                value={reviewData.comment}
                onChange={(e) => setReviewData((prev) => ({ ...prev, comment: e.target.value }))}
                rows={4}
              />

              <div className="flex space-x-3">
                <Button
                  onClick={handleReviewSubmit}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  disabled={!reviewData.comment.trim()}
                >
                  Publier l'Avis
                </Button>
                <Button variant="outline" onClick={() => setShowReviewForm(false)} className="flex-1">
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Verification Request Modal */}
      {showVerificationRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Demander une Vérification de Document</CardTitle>
              <p className="text-sm text-gray-600">
                Faites vérifier vos documents par {agentData.name} - Expert certifié
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Package Selection */}
              <div>
                <label className="block text-sm font-medium mb-3">Choisissez votre package</label>
                <div className="grid md:grid-cols-3 gap-4">
                  {verificationPackages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        verificationData.package === pkg.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setVerificationData((prev) => ({ ...prev, package: pkg.id }))}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{pkg.name}</h4>
                        <span className="text-lg font-bold text-green-600">{pkg.price}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Délai: {pkg.duration}</p>
                      <ul className="text-xs space-y-1">
                        {pkg.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center">
                            <CheckCircle className="w-3 h-3 text-green-500 mr-1 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Document Type */}
              <div>
                <label className="block text-sm font-medium mb-2">Type de Document</label>
                <Select
                  value={verificationData.documentType}
                  onValueChange={(value) => setVerificationData((prev) => ({ ...prev, documentType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez le type de document" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="titre-propriete">Titre de Propriété</SelectItem>
                    <SelectItem value="acte-vente">Acte de Vente</SelectItem>
                    <SelectItem value="certificat-propriete">Certificat de Propriété</SelectItem>
                    <SelectItem value="plan-cadastral">Plan Cadastral</SelectItem>
                    <SelectItem value="concession-agricole">Concession Agricole</SelectItem>
                    <SelectItem value="permis-construire">Permis de Construire</SelectItem>
                    <SelectItem value="autre">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Urgency */}
              <div>
                <label className="block text-sm font-medium mb-2">Urgence</label>
                <Select
                  value={verificationData.urgency}
                  onValueChange={(value) => setVerificationData((prev) => ({ ...prev, urgency: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="urgent">Urgent (+50% du prix)</SelectItem>
                    <SelectItem value="emergency">Urgence Extrême (+100% du prix)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium mb-2">Documents à Vérifier</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="hidden"
                    id="verification-files"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || [])
                      setVerificationData((prev) => ({ ...prev, files }))
                    }}
                  />
                  <label htmlFor="verification-files" className="cursor-pointer">
                    <div className="space-y-2">
                      <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                        <FileText className="w-6 h-6 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Cliquez pour télécharger</p>
                        <p className="text-xs text-gray-500">PDF, JPG, PNG jusqu'à 10MB chacun</p>
                      </div>
                    </div>
                  </label>
                </div>
                {verificationData.files.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {verificationData.files.map((file, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm">{file.name}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            const newFiles = verificationData.files.filter((_, i) => i !== idx)
                            setVerificationData((prev) => ({ ...prev, files: newFiles }))
                          }}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium mb-2">Description / Instructions Spéciales</label>
                <Textarea
                  placeholder="Décrivez votre demande, contexte, ou instructions spéciales pour l'agent..."
                  value={verificationData.description}
                  onChange={(e) => setVerificationData((prev) => ({ ...prev, description: e.target.value }))}
                  rows={3}
                />
              </div>

              {/* Summary */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Résumé de la Commande</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Package:</span>
                    <span>{verificationPackages.find((p) => p.id === verificationData.package)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Prix de base:</span>
                    <span>{verificationPackages.find((p) => p.id === verificationData.package)?.price}</span>
                  </div>
                  {verificationData.urgency !== "standard" && (
                    <div className="flex justify-between text-orange-600">
                      <span>Supplément urgence:</span>
                      <span>+{verificationData.urgency === "urgent" ? "50%" : "100%"}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between font-semibold">
                    <span>Total:</span>
                    <span className="text-green-600">
                      {(() => {
                        const basePrice = Number.parseInt(
                          verificationPackages.find((p) => p.id === verificationData.package)?.price.split(" ")[0] ||
                            "0",
                        )
                        const multiplier =
                          verificationData.urgency === "urgent" ? 1.5 : verificationData.urgency === "emergency" ? 2 : 1
                        return Math.round(basePrice * multiplier) + " USD"
                      })()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={() => {
                    // Handle verification request submission
                    alert("Demande de vérification envoyée avec succès!")
                    setShowVerificationRequest(false)
                    setVerificationData({
                      documentType: "",
                      urgency: "standard",
                      package: "basic",
                      files: [],
                      description: "",
                    })
                  }}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  disabled={!verificationData.documentType || verificationData.files.length === 0}
                >
                  Confirmer et Payer
                </Button>
                <Button variant="outline" onClick={() => setShowVerificationRequest(false)} className="flex-1">
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
