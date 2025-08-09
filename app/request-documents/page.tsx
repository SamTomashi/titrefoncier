"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Shield, FileText, CreditCard, Clock, CheckCircle, Globe, DollarSign, MapPin } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const documentTypes = [
  {
    id: "certificat-propriete",
    name: "Certificat de Propriété Foncière",
    fee: "100 USD",
    duration: "15-20 jours",
    description: "Document officiel attestant de la propriété d'un terrain",
  },
  {
    id: "plan-bornage",
    name: "Plan de Bornage",
    fee: "75 USD",
    duration: "10-15 jours",
    description: "Plan délimitant précisément les contours de votre propriété",
  },
  {
    id: "quitus-fiscal",
    name: "Quitus Fiscal",
    fee: "50 USD",
    duration: "5-7 jours",
    description: "Attestation de paiement des taxes foncières",
  },
  {
    id: "autorisation-construire",
    name: "Autorisation de Construire",
    fee: "200 USD",
    duration: "30-45 jours",
    description: "Permis officiel pour construire sur votre terrain",
  },
  {
    id: "concession-agricole",
    name: "Concession Agricole",
    fee: "300 USD",
    duration: "45-60 jours",
    description: "Droit d'exploitation agricole d'un terrain",
  },
  {
    id: "acte-vente",
    name: "Acte de Vente Authentifié",
    fee: "150 USD",
    duration: "20-25 jours",
    description: "Document légal de transfert de propriété",
  },
]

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

export default function RequestDocumentsPage() {
  const [selectedDocument, setSelectedDocument] = useState("")
  const [formData, setFormData] = useState({
    propertyName: "",
    propertyLocation: "",
    province: "",
    propertySize: "",
    currentOwner: "",
    phoneNumber: "",
    email: "",
    urgentProcessing: false,
    additionalNotes: "",
  })
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const selectedDocumentInfo = documentTypes.find((doc) => doc.id === selectedDocument)

  const calculateTotal = () => {
    if (!selectedDocumentInfo) return "0 USD"
    const baseFee = Number.parseInt(selectedDocumentInfo.fee.replace(" USD", ""))
    const urgentFee = formData.urgentProcessing ? Math.floor(baseFee * 0.5) : 0
    return `${baseFee + urgentFee} USD`
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false)
      setStep(4) // Success step
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">Affairefonciere.com</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-600 hover:text-green-600 transition-colors">
              Accueil
            </Link>
            <Link href="/agents" className="text-gray-600 hover:text-green-600 transition-colors">
              Trouver Agents
            </Link>
            <Link href="/upload" className="text-gray-600 hover:text-green-600 transition-colors">
              Vérifier Documents
            </Link>
            <Link href="/portfolio" className="text-gray-600 hover:text-green-600 transition-colors">
              Mon Portefeuille
            </Link>
          </nav>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="flex items-center space-x-1">
              <Globe className="h-4 w-4" />
              <span>FR</span>
            </Button>
            <span className="text-sm text-gray-600">Bon retour, Jean!</span>
            <Button variant="ghost">Compte</Button>
          </div>
        </div>
      </header>

      {/* Ad Space - Top Banner */}
      <div className="bg-green-50 border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="bg-white rounded-lg border-2 border-dashed border-green-300 p-4 text-center">
            <p className="text-sm text-green-600 font-medium">
              🏛️ Service Officiel - Partenaire du Ministère des Affaires Foncières
            </p>
            <p className="text-xs text-green-500">Évitez les files d'attente - Demandez vos documents en ligne</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Demander des Documents Officiels</h1>
            <p className="text-xl text-gray-600">
              Obtenez vos documents fonciers officiels sans vous déplacer - Service gouvernemental intégré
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
                <span>Sélection</span>
                <span>Informations</span>
                <span>Paiement</span>
                <span>Confirmation</span>
              </div>
            </div>
          </div>

          {/* Step 1: Document Selection */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 h-5 w-5" />
                  Sélectionnez le Type de Document
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {documentTypes.map((doc) => (
                  <div
                    key={doc.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedDocument === doc.id
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 hover:border-green-300"
                    }`}
                    onClick={() => setSelectedDocument(doc.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            checked={selectedDocument === doc.id}
                            onChange={() => setSelectedDocument(doc.id)}
                            className="text-green-600"
                          />
                          <div>
                            <h3 className="font-semibold text-gray-900">{doc.name}</h3>
                            <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-1">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          <span className="font-semibold text-green-600">{doc.fee}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span>{doc.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-6 flex justify-end">
                  <Button
                    onClick={() => setStep(2)}
                    disabled={!selectedDocument}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Continuer
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Property Information */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5" />
                  Informations sur la Propriété
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="propertyName">Nom/Description de la Propriété *</Label>
                    <Input
                      id="propertyName"
                      placeholder="Ex: Terrain résidentiel Gombe"
                      value={formData.propertyName}
                      onChange={(e) => handleInputChange("propertyName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="propertySize">Superficie</Label>
                    <Input
                      id="propertySize"
                      placeholder="Ex: 500 m² ou 2 hectares"
                      value={formData.propertySize}
                      onChange={(e) => handleInputChange("propertySize", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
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
                    <Label htmlFor="propertyLocation">Localisation Précise *</Label>
                    <Input
                      id="propertyLocation"
                      placeholder="Ex: Avenue Kasavubu, Commune de Gombe"
                      value={formData.propertyLocation}
                      onChange={(e) => handleInputChange("propertyLocation", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentOwner">Nom du Propriétaire Actuel *</Label>
                    <Input
                      id="currentOwner"
                      placeholder="Nom complet"
                      value={formData.currentOwner}
                      onChange={(e) => handleInputChange("currentOwner", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Numéro de Téléphone *</Label>
                    <Input
                      id="phoneNumber"
                      placeholder="+243 XXX XXX XXX"
                      value={formData.phoneNumber}
                      onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Adresse Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additionalNotes">Notes Additionnelles</Label>
                  <Textarea
                    id="additionalNotes"
                    placeholder="Informations supplémentaires qui pourraient être utiles..."
                    value={formData.additionalNotes}
                    onChange={(e) => handleInputChange("additionalNotes", e.target.value)}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="urgentProcessing"
                    checked={formData.urgentProcessing}
                    onCheckedChange={(checked) => handleInputChange("urgentProcessing", checked as boolean)}
                  />
                  <Label htmlFor="urgentProcessing" className="text-sm">
                    Traitement urgent (+50% de frais, délai réduit de moitié)
                  </Label>
                </div>

                <div className="pt-6 flex justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Retour
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    className="bg-green-600 hover:bg-green-700"
                    disabled={
                      !formData.propertyName ||
                      !formData.province ||
                      !formData.propertyLocation ||
                      !formData.currentOwner ||
                      !formData.phoneNumber ||
                      !formData.email
                    }
                  >
                    Continuer
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Payment */}
          {step === 3 && selectedDocumentInfo && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="mr-2 h-5 w-5" />
                  Récapitulatif et Paiement
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Order Summary */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Récapitulatif de la Commande</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Document:</span>
                      <span className="font-medium">{selectedDocumentInfo.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Propriété:</span>
                      <span className="font-medium">{formData.propertyName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Localisation:</span>
                      <span className="font-medium">
                        {formData.propertyLocation}, {formData.province}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Délai de traitement:</span>
                      <span className="font-medium">
                        {formData.urgentProcessing
                          ? `${selectedDocumentInfo.duration.split("-")[0]}-${Math.ceil(Number.parseInt(selectedDocumentInfo.duration.split("-")[1]) / 2)} jours (Urgent)`
                          : selectedDocumentInfo.duration}
                      </span>
                    </div>
                    <hr />
                    <div className="flex justify-between">
                      <span>Frais de base:</span>
                      <span>{selectedDocumentInfo.fee}</span>
                    </div>
                    {formData.urgentProcessing && (
                      <div className="flex justify-between text-yellow-600">
                        <span>Frais urgent (+50%):</span>
                        <span>
                          +{Math.floor(Number.parseInt(selectedDocumentInfo.fee.replace(" USD", "")) * 0.5)} USD
                        </span>
                      </div>
                    )}
                    <hr />
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total:</span>
                      <span className="text-green-600">{calculateTotal()}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Méthode de Paiement</h3>
                  <div className="space-y-3">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center space-x-3">
                        <input type="radio" name="payment" defaultChecked className="text-green-600" />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">Mobile Money</span>
                            <Badge className="bg-blue-100 text-blue-800">Recommandé</Badge>
                          </div>
                          <p className="text-sm text-gray-600">Airtel Money, Orange Money, M-Pesa</p>
                        </div>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center space-x-3">
                        <input type="radio" name="payment" className="text-green-600" />
                        <div>
                          <span className="font-medium">Virement Bancaire</span>
                          <p className="text-sm text-gray-600">Banque Commerciale du Congo, Rawbank, etc.</p>
                        </div>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center space-x-3">
                        <input type="radio" name="payment" className="text-green-600" />
                        <div>
                          <span className="font-medium">Paiement en Espèces</span>
                          <p className="text-sm text-gray-600">À nos bureaux partenaires</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex justify-between">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    Retour
                  </Button>
                  <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Traitement...
                      </>
                    ) : (
                      "Confirmer et Payer"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Demande Soumise avec Succès!</h2>
                  <p className="text-gray-600">Votre demande de document a été transmise aux autorités compétentes.</p>
                </div>

                <div className="bg-green-50 rounded-lg p-6 mb-6">
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Numéro de Suivi:</span>
                      <p className="font-mono font-bold text-green-600">
                        DOC-2024-{Math.random().toString(36).substr(2, 6).toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Délai Estimé:</span>
                      <p className="font-medium">{selectedDocumentInfo?.duration}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Vous recevrez des notifications par SMS et email sur l'avancement de votre demande.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link href="/portfolio">
                      <Button className="bg-green-600 hover:bg-green-700">Voir Mon Portefeuille</Button>
                    </Link>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setStep(1)
                        setSelectedDocument("")
                        setFormData({
                          propertyName: "",
                          propertyLocation: "",
                          province: "",
                          propertySize: "",
                          currentOwner: "",
                          phoneNumber: "",
                          email: "",
                          urgentProcessing: false,
                          additionalNotes: "",
                        })
                      }}
                    >
                      Nouvelle Demande
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Ad Space - Bottom */}
          <Card className="mt-8">
            <CardContent className="p-6">
              <div className="bg-gradient-to-r from-yellow-50 to-green-50 rounded-lg border-2 border-dashed border-gray-300 p-6 text-center">
                <p className="text-lg font-medium text-gray-700 mb-2">⚡ Service Express Disponible</p>
                <p className="text-sm text-gray-600 mb-4">
                  Besoin de vos documents en urgence ? Notre service express réduit les délais de moitié
                </p>
                <Badge className="bg-yellow-100 text-yellow-800">+50% de frais pour traitement prioritaire</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
