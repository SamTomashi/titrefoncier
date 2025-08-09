"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, CheckCircle, Eye, Upload, DollarSign, Users, Star, TrendingUp } from "lucide-react"
import { useState } from "react"
import { Header } from "@/components/header"

const mockVerificationRequests = [
  {
    id: 1,
    clientName: "Jean-Baptiste M.",
    documentType: "Titre de Propriété",
    propertyName: "Terrain Résidentiel - Gombe",
    package: "Premium",
    status: "Nouveau",
    requestDate: "2024-01-12",
    price: "50 USD",
    urgency: "standard",
    files: ["titre_propriete.pdf", "plan_situation.jpg"],
    description:
      "Vérification avant achat immobilier important. Merci de vérifier l'authenticité et la conformité légale.",
  },
  {
    id: 2,
    clientName: "Grace N.",
    documentType: "Acte de Vente",
    package: "Basique",
    status: "En Cours",
    requestDate: "2024-01-10",
    price: "25 USD",
    urgency: "urgent",
    files: ["acte_vente.pdf"],
    description: "Vérification urgente pour finaliser transaction cette semaine.",
    progress: 75,
  },
  {
    id: 3,
    clientName: "David K.",
    documentType: "Plan Cadastral",
    package: "Complet",
    status: "Prêt à Livrer",
    requestDate: "2024-01-08",
    price: "100 USD",
    urgency: "standard",
    files: ["plan_cadastral.pdf", "coordonnees_gps.txt"],
    description: "Vérification complète avec visite sur site si nécessaire.",
    completedDate: "2024-01-12",
  },
]

export default function AgentDashboard() {
  const [activeTab, setActiveTab] = useState("requests")
  const [selectedRequest, setSelectedRequest] = useState<any>(null)
  const [verificationReport, setVerificationReport] = useState({
    status: "valid",
    confidence: 95,
    issues: "",
    recommendations: "",
    reportFile: null as File | null,
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Nouveau":
        return <Badge className="bg-blue-100 text-blue-800">Nouveau</Badge>
      case "En Cours":
        return <Badge className="bg-yellow-100 text-yellow-800">En Cours</Badge>
      case "Prêt à Livrer":
        return <Badge className="bg-green-100 text-green-800">Prêt à Livrer</Badge>
      case "Livré":
        return <Badge className="bg-gray-100 text-gray-800">Livré</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const handleAcceptRequest = (requestId: number) => {
    alert("Demande acceptée! Le client sera notifié.")
  }

  const handleSubmitReport = () => {
    alert("Rapport de vérification soumis avec succès!")
    setSelectedRequest(null)
    setVerificationReport({
      status: "valid",
      confidence: 95,
      issues: "",
      recommendations: "",
      reportFile: null,
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userInfo={{ name: "Marie", isLoggedIn: true, userType: "agent" }} />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Tableau de Bord Agent</h1>
            <p className="text-xl text-gray-600">Gérez vos demandes de vérification et votre activité</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Demandes Actives</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {mockVerificationRequests.filter((r) => r.status !== "Livré").length}
                  </p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Revenus ce Mois</p>
                  <p className="text-3xl font-bold text-green-600">$425</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Clients Satisfaits</p>
                  <p className="text-3xl font-bold text-purple-600">127</p>
                </div>
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Note Moyenne</p>
                  <p className="text-3xl font-bold text-yellow-600">4.9</p>
                </div>
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="requests">Demandes de Vérification</TabsTrigger>
            <TabsTrigger value="completed">Historique</TabsTrigger>
            <TabsTrigger value="analytics">Analytiques</TabsTrigger>
          </TabsList>

          {/* Verification Requests Tab */}
          <TabsContent value="requests" className="space-y-6">
            <div className="space-y-4">
              {mockVerificationRequests
                .filter((r) => r.status !== "Livré")
                .map((request) => (
                  <Card key={request.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <FileText className="h-5 w-5 text-blue-600" />
                            <div>
                              <h3 className="font-semibold text-gray-900">{request.documentType}</h3>
                              <p className="text-sm text-gray-600">Client: {request.clientName}</p>
                            </div>
                          </div>

                          <div className="grid md:grid-cols-4 gap-4 text-sm mb-4">
                            <div>
                              <span className="text-gray-500">Package:</span>
                              <p className="font-medium">{request.package}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">Prix:</span>
                              <p className="font-medium text-green-600">{request.price}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">Urgence:</span>
                              <p className="font-medium capitalize">{request.urgency}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">Date:</span>
                              <p className="font-medium">{new Date(request.requestDate).toLocaleDateString("fr-FR")}</p>
                            </div>
                          </div>

                          {request.description && (
                            <div className="mb-4">
                              <span className="text-sm text-gray-500">Description:</span>
                              <p className="text-sm mt-1 bg-gray-50 p-3 rounded">{request.description}</p>
                            </div>
                          )}

                          <div className="mb-4">
                            <span className="text-sm text-gray-500">Fichiers ({request.files.length}):</span>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {request.files.map((file, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  <FileText className="w-3 h-3 mr-1" />
                                  {file}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {request.status === "En Cours" && request.progress && (
                            <div className="mb-4">
                              <div className="flex justify-between text-sm mb-1">
                                <span>Progression</span>
                                <span>{request.progress}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{ width: `${request.progress}%` }}
                                ></div>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col items-end space-y-2">
                          {getStatusBadge(request.status)}
                          <div className="flex space-x-2">
                            {request.status === "Nouveau" && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => handleAcceptRequest(request.id)}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  Accepter
                                </Button>
                                <Button size="sm" variant="outline">
                                  Décliner
                                </Button>
                              </>
                            )}
                            {request.status === "En Cours" && (
                              <Button
                                size="sm"
                                onClick={() => setSelectedRequest(request)}
                                className="bg-blue-600 hover:bg-blue-700"
                              >
                                <Upload className="h-3 w-3 mr-1" />
                                Soumettre Rapport
                              </Button>
                            )}
                            {request.status === "Prêt à Livrer" && (
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Marquer Livré
                              </Button>
                            )}
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3 mr-1" />
                              Détails
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          {/* Completed Tab */}
          <TabsContent value="completed" className="space-y-6">
            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Historique des Vérifications</h3>
                <p className="text-gray-600">Consultez toutes vos vérifications terminées et leurs rapports.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance ce Mois</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Demandes Traitées</span>
                      <span className="font-bold">15</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taux de Satisfaction</span>
                      <span className="font-bold text-green-600">98%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Temps Moyen de Traitement</span>
                      <span className="font-bold">2.3 jours</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Revenus Générés</span>
                      <span className="font-bold text-green-600">$425</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tendances</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center h-32">
                    <div className="text-center">
                      <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Croissance de 25% ce mois</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Report Submission Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Soumettre Rapport de Vérification</CardTitle>
              <p className="text-sm text-gray-600">
                {selectedRequest.documentType} - {selectedRequest.clientName}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Statut du Document</label>
                <Select
                  value={verificationReport.status}
                  onValueChange={(value) => setVerificationReport((prev) => ({ ...prev, status: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="valid">Valide</SelectItem>
                    <SelectItem value="invalid">Non Valide</SelectItem>
                    <SelectItem value="problematic">Problématique</SelectItem>
                    <SelectItem value="needs_review">Nécessite Révision</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Niveau de Confiance (%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={verificationReport.confidence}
                  onChange={(e) =>
                    setVerificationReport((prev) => ({ ...prev, confidence: Number.parseInt(e.target.value) }))
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>0%</span>
                  <span className="font-medium">{verificationReport.confidence}%</span>
                  <span>100%</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Problèmes Détectés (optionnel)</label>
                <Textarea
                  placeholder="Listez les problèmes ou anomalies détectés..."
                  value={verificationReport.issues}
                  onChange={(e) => setVerificationReport((prev) => ({ ...prev, issues: e.target.value }))}
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Recommandations</label>
                <Textarea
                  placeholder="Vos recommandations et conseils pour le client..."
                  value={verificationReport.recommendations}
                  onChange={(e) => setVerificationReport((prev) => ({ ...prev, recommendations: e.target.value }))}
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Rapport Détaillé (PDF)</label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) =>
                    setVerificationReport((prev) => ({ ...prev, reportFile: e.target.files?.[0] || null }))
                  }
                  className="w-full p-2 border rounded"
                />
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={handleSubmitReport}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  disabled={!verificationReport.recommendations.trim()}
                >
                  Soumettre Rapport
                </Button>
                <Button variant="outline" onClick={() => setSelectedRequest(null)} className="flex-1">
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
