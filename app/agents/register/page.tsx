"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Shield, User, MapPin, Upload, CreditCard, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"

const provinces = [
  "Kinshasa",
  "Kongo Central",
  "Kwilu",
  "Kwango",
  "Mai-Ndombe",
  "Kasaï",
  "Kasaï Central",
  "Kasaï Oriental",
  "Lomami",
  "Sankuru",
  "Maniema",
  "Sud-Kivu",
  "Nord-Kivu",
  "Ituri",
  "Haut-Uele",
  "Bas-Uele",
  "Tshopo",
  "Mongala",
  "Équateur",
  "Sud-Ubangui",
  "Nord-Ubangui",
  "Tshuapa",
  "Haut-Katanga",
  "Lualaba",
  "Haut-Lomami",
  "Tanganyika",
]

const specialties = [
  "Résidentiel",
  "Commercial",
  "Agricole",
  "Industriel",
  "Documentation Légale",
  "Arpentage",
  "Évaluation Foncière",
  "Contentieux Foncier",
]

const subscriptionPlans = [
  {
    id: "basic",
    name: "Profil Basique",
    price: "25 USD/mois",
    features: [
      "Profil visible dans les résultats",
      "Informations de contact",
      "Jusqu'à 3 spécialités",
      "Badge 'Agent Vérifié'",
    ],
  },
  {
    id: "premium",
    name: "Profil Premium",
    price: "50 USD/mois",
    features: [
      "Tout du plan Basique",
      "Profil mis en avant",
      "Photos et portfolio",
      "Spécialités illimitées",
      "Badge 'Agent Premium'",
      "Statistiques détaillées",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Cabinet/Entreprise",
    price: "100 USD/mois",
    features: [
      "Tout du plan Premium",
      "Profil d'entreprise complet",
      "Équipe d'agents",
      "Logo et branding",
      "Support prioritaire",
      "API d'intégration",
    ],
  },
]

export default function AgentRegisterPage() {
  const [step, setStep] = useState(1)
  const [selectedPlan, setSelectedPlan] = useState("premium")
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    whatsapp: "",

    // Professional Info
    licenseNumber: "",
    experience: "",
    education: "",
    languages: [] as string[],

    // Location
    province: "",
    city: "",
    address: "",

    // Specialties
    selectedSpecialties: [] as string[],

    // Profile
    bio: "",
    achievements: "",

    // Documents
    profilePhoto: null as File | null,
    licenseDocument: null as File | null,

    // Terms
    agreeToTerms: false,
    agreeToFees: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSpecialtyToggle = (specialty: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedSpecialties: prev.selectedSpecialties.includes(specialty)
        ? prev.selectedSpecialties.filter((s) => s !== specialty)
        : [...prev.selectedSpecialties, specialty],
    }))
  }

  const handleLanguageToggle = (language: string) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.includes(language)
        ? prev.languages.filter((l) => l !== language)
        : [...prev.languages, language],
    }))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulate registration process
    setTimeout(() => {
      setIsSubmitting(false)
      setStep(4) // Success step
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Devenir Agent Partenaire</h1>
            <p className="text-xl text-gray-600">
              Rejoignez notre réseau d'agents fonciers certifiés et développez votre clientèle
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step >= stepNumber ? "bg-green-600 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {step > stepNumber ? <CheckCircle className="w-4 h-4" /> : stepNumber}
                  </div>
                  {stepNumber < 4 && (
                    <div className={`w-16 h-1 mx-2 ${step > stepNumber ? "bg-green-600" : "bg-gray-200"}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-2">
              <div className="grid grid-cols-4 gap-8 text-xs text-center text-gray-600">
                <span>Informations</span>
                <span>Profil</span>
                <span>Abonnement</span>
                <span>Confirmation</span>
              </div>
            </div>
          </div>

          {/* Step 1: Personal & Professional Info */}
          {step === 1 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="mr-2 h-5 w-5" />
                    Informations Personnelles
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Prénom *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        placeholder="Votre prénom"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Nom *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="votre@email.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="+243 XXX XXX XXX"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">WhatsApp (optionnel)</Label>
                    <Input
                      id="whatsapp"
                      value={formData.whatsapp}
                      onChange={(e) => handleInputChange("whatsapp", e.target.value)}
                      placeholder="+243 XXX XXX XXX"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="mr-2 h-5 w-5" />
                    Informations Professionnelles
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="licenseNumber">Numéro de Licence *</Label>
                      <Input
                        id="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={(e) => handleInputChange("licenseNumber", e.target.value)}
                        placeholder="Ex: AF-2024-001234"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="experience">Années d'Expérience *</Label>
                      <Select
                        value={formData.experience}
                        onValueChange={(value) => handleInputChange("experience", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-2">1-2 ans</SelectItem>
                          <SelectItem value="3-5">3-5 ans</SelectItem>
                          <SelectItem value="6-10">6-10 ans</SelectItem>
                          <SelectItem value="11-15">11-15 ans</SelectItem>
                          <SelectItem value="15+">Plus de 15 ans</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="education">Formation/Diplômes</Label>
                    <Textarea
                      id="education"
                      value={formData.education}
                      onChange={(e) => handleInputChange("education", e.target.value)}
                      placeholder="Décrivez votre formation et vos diplômes..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Langues Parlées</Label>
                    <div className="flex flex-wrap gap-2">
                      {["Français", "Lingala", "Swahili", "Kikongo", "Tshiluba", "Anglais"].map((language) => (
                        <div key={language} className="flex items-center space-x-2">
                          <Checkbox
                            id={language}
                            checked={formData.languages.includes(language)}
                            onCheckedChange={() => handleLanguageToggle(language)}
                          />
                          <Label htmlFor={language} className="text-sm">
                            {language}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="mr-2 h-5 w-5" />
                    Localisation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="province">Province *</Label>
                      <Select value={formData.province} onValueChange={(value) => handleInputChange("province", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez une province" />
                        </SelectTrigger>
                        <SelectContent>
                          {provinces.map((province) => (
                            <SelectItem key={province} value={province}>
                              {province}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">Ville *</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                        placeholder="Votre ville"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Adresse Complète</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      placeholder="Adresse de votre bureau ou lieu de travail..."
                    />
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button
                  onClick={() => setStep(2)}
                  className="bg-green-600 hover:bg-green-700"
                  disabled={
                    !formData.firstName ||
                    !formData.lastName ||
                    !formData.email ||
                    !formData.phone ||
                    !formData.licenseNumber ||
                    !formData.experience ||
                    !formData.province ||
                    !formData.city
                  }
                >
                  Continuer
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Profile & Specialties */}
          {step === 2 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Spécialités</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Label>Sélectionnez vos domaines d'expertise *</Label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {specialties.map((specialty) => (
                        <div key={specialty} className="flex items-center space-x-2">
                          <Checkbox
                            id={specialty}
                            checked={formData.selectedSpecialties.includes(specialty)}
                            onCheckedChange={() => handleSpecialtyToggle(specialty)}
                          />
                          <Label htmlFor={specialty}>{specialty}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Profil Public</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bio">Biographie Professionnelle *</Label>
                    <Textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => handleInputChange("bio", e.target.value)}
                      placeholder="Présentez-vous à vos futurs clients. Décrivez votre expérience, votre approche, vos réussites..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="achievements">Réalisations & Certifications</Label>
                    <Textarea
                      id="achievements"
                      value={formData.achievements}
                      onChange={(e) => handleInputChange("achievements", e.target.value)}
                      placeholder="Mentionnez vos certifications, prix, projets remarquables..."
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Upload className="mr-2 h-5 w-5" />
                    Documents & Photos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="profilePhoto">Photo de Profil *</Label>
                    <Input
                      id="profilePhoto"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleInputChange("profilePhoto", e.target.files?.[0] || null)}
                    />
                    <p className="text-xs text-gray-500">Format JPG, PNG. Taille max: 2MB</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="licenseDocument">Document de Licence *</Label>
                    <Input
                      id="licenseDocument"
                      type="file"
                      accept=".pdf,.jpg,.png"
                      onChange={(e) => handleInputChange("licenseDocument", e.target.files?.[0] || null)}
                    />
                    <p className="text-xs text-gray-500">Copie de votre licence professionnelle (PDF, JPG, PNG)</p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Retour
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="bg-green-600 hover:bg-green-700"
                  disabled={formData.selectedSpecialties.length === 0 || !formData.bio}
                >
                  Continuer
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Subscription Plans */}
          {step === 3 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="mr-2 h-5 w-5" />
                    Choisissez Votre Plan d'Abonnement
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    {subscriptionPlans.map((plan) => (
                      <div
                        key={plan.id}
                        className={`border rounded-lg p-6 cursor-pointer transition-all relative ${
                          selectedPlan === plan.id
                            ? "border-green-500 bg-green-50"
                            : "border-gray-200 hover:border-green-300"
                        }`}
                        onClick={() => setSelectedPlan(plan.id)}
                      >
                        {plan.popular && (
                          <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-green-600">
                            Populaire
                          </Badge>
                        )}

                        <div className="text-center mb-4">
                          <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                          <div className="text-2xl font-bold text-green-600 mt-2">{plan.price}</div>
                        </div>

                        <ul className="space-y-2 mb-4">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-center text-sm">
                              <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>

                        <div className="flex items-center justify-center">
                          <input
                            type="radio"
                            checked={selectedPlan === plan.id}
                            onChange={() => setSelectedPlan(plan.id)}
                            className="text-green-600"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">💡 Pourquoi un abonnement ?</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Maintien de la qualité du réseau d'agents</li>
                      <li>• Support technique et marketing continu</li>
                      <li>• Outils de gestion et statistiques</li>
                      <li>• Vérification continue des licences</li>
                    </ul>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked)}
                      />
                      <Label htmlFor="agreeToTerms" className="text-sm">
                        J'accepte les{" "}
                        <Link href="/terms-agents" className="text-green-600 hover:underline">
                          Conditions d'Utilisation pour Agents
                        </Link>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="agreeToFees"
                        checked={formData.agreeToFees}
                        onCheckedChange={(checked) => handleInputChange("agreeToFees", checked)}
                      />
                      <Label htmlFor="agreeToFees" className="text-sm">
                        Je comprends que l'abonnement sera renouvelé automatiquement chaque mois
                      </Label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Retour
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !formData.agreeToTerms || !formData.agreeToFees}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Traitement...
                    </>
                  ) : (
                    "Finaliser l'Inscription"
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Inscription Soumise avec Succès!</h2>
                  <p className="text-gray-600">Votre demande d'inscription est en cours de vérification.</p>
                </div>

                <div className="bg-green-50 rounded-lg p-6 mb-6">
                  <h3 className="font-semibold text-green-900 mb-3">Prochaines Étapes:</h3>
                  <div className="text-left space-y-2 text-sm text-green-800">
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs mr-3">
                        1
                      </div>
                      Vérification de vos documents (24-48h)
                    </div>
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs mr-3">
                        2
                      </div>
                      Validation de votre licence professionnelle
                    </div>
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs mr-3">
                        3
                      </div>
                      Activation de votre profil
                    </div>
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs mr-3">
                        4
                      </div>
                      Réception de vos identifiants de connexion
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Vous recevrez un email de confirmation avec les détails de votre abonnement et les instructions de
                    paiement.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link href="/agents">
                      <Button className="bg-green-600 hover:bg-green-700">Voir les Agents</Button>
                    </Link>
                    <Link href="/">
                      <Button variant="outline">Retour à l'Accueil</Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
