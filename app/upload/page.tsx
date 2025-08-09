"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, Shield, CheckCircle, AlertCircle, Download, Eye, Lock } from "lucide-react"
import Link from "next/link"
import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Header } from "@/components/header"

interface AnalysisResult {
  ownershipScore: number
  authenticityScore: number
  documentType: string
  issueDate: string
  status: "processing" | "completed"
  issues: string[]
  recommendations: string[]
}

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [showLoginPrompt, setShowLoginPrompt] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles)
    setAnalysisResult(null)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
    },
    maxFiles: 5,
  })

  const handleAnalyze = async () => {
    if (files.length === 0) return

    setIsAnalyzing(true)

    // Simulate analysis process
    setTimeout(() => {
      const mockResult: AnalysisResult = {
        ownershipScore: Math.floor(Math.random() * 30) + 70, // 70-100
        authenticityScore: Math.floor(Math.random() * 25) + 75, // 75-100
        documentType: "Certificat de Propriété Foncière",
        issueDate: "2019-03-15",
        status: "completed",
        issues: ["Discordance mineure dans le format de signature", "Qualité du filigrane pourrait être plus claire"],
        recommendations: [
          "Vérifier la signature avec l'autorité émettrice",
          "Demander un scan haute résolution si nécessaire",
        ],
      }
      setAnalysisResult(mockResult)
      setIsAnalyzing(false)
    }, 3000)
  }

  const handleDownloadReport = () => {
    setShowLoginPrompt(true)
  }

  const handleViewDetails = () => {
    setShowLoginPrompt(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Ad Space - Top Banner */}
      <div className="bg-blue-50 border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="bg-white rounded-lg border-2 border-dashed border-blue-300 p-4 text-center">
            <p className="text-sm text-blue-600 font-medium">📋 Service Express - Vérification de Documents en 24h</p>
            <p className="text-xs text-blue-500">Partenaire officiel du Ministère des Affaires Foncières RDC</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Vérification de Documents</h1>
            <p className="text-xl text-gray-600">
              Téléchargez vos documents fonciers pour une analyse d'authenticité instantanée
            </p>
          </div>

          {/* Upload Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="mr-2 h-5 w-5" />
                Télécharger Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragActive
                    ? "border-green-500 bg-green-50"
                    : "border-gray-300 hover:border-green-400 hover:bg-gray-50"
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                {isDragActive ? (
                  <p className="text-lg text-green-600">Déposez les fichiers ici...</p>
                ) : (
                  <div>
                    <p className="text-lg text-gray-600 mb-2">
                      Glissez-déposez vos documents ici, ou cliquez pour sélectionner des fichiers
                    </p>
                    <p className="text-sm text-gray-500">Supporte PDF, PNG, JPG (Max 5 fichiers, 10MB chacun)</p>
                  </div>
                )}
              </div>

              {/* File List */}
              {files.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-medium text-gray-900 mb-3">Fichiers Sélectionnés:</h3>
                  <div className="space-y-2">
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-green-600 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">{file.name}</p>
                            <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <Badge variant="secondary">Prêt</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Analyze Button */}
              {files.length > 0 && !analysisResult && (
                <div className="mt-6 text-center">
                  <Button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    size="lg"
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Analyse en cours...
                      </>
                    ) : (
                      <>
                        <Shield className="mr-2 h-5 w-5" />
                        Analyser Documents
                      </>
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Analysis Progress */}
          {isAnalyzing && (
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Analyse de Vos Documents</h3>
                  <Progress value={66} className="mb-4" />
                  <p className="text-sm text-gray-600">
                    Notre IA examine l'authenticité des documents, les détails de propriété et la conformité légale...
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Analysis Results */}
          {analysisResult && (
            <div className="space-y-6">
              {/* Score Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">Score de Propriété</h3>
                      <Badge
                        className={`${
                          analysisResult.ownershipScore >= 90
                            ? "bg-green-100 text-green-800"
                            : analysisResult.ownershipScore >= 70
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {analysisResult.ownershipScore >= 90
                          ? "Excellent"
                          : analysisResult.ownershipScore >= 70
                            ? "Bon"
                            : "À Réviser"}
                      </Badge>
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">{analysisResult.ownershipScore}%</div>
                    <Progress value={analysisResult.ownershipScore} className="mb-2" />
                    <p className="text-sm text-gray-600">Score de vérification de propriété du document</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">Score d'Authenticité</h3>
                      <Badge
                        className={`${
                          analysisResult.authenticityScore >= 90
                            ? "bg-green-100 text-green-800"
                            : analysisResult.authenticityScore >= 70
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {analysisResult.authenticityScore >= 90
                          ? "Vérifié"
                          : analysisResult.authenticityScore >= 70
                            ? "Probablement Authentique"
                            : "Douteux"}
                      </Badge>
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">{analysisResult.authenticityScore}%</div>
                    <Progress value={analysisResult.authenticityScore} className="mb-2" />
                    <p className="text-sm text-gray-600">Score de vérification d'authenticité du document</p>
                  </CardContent>
                </Card>
              </div>

              {/* Document Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="mr-2 h-5 w-5" />
                    Informations du Document
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Informations de Base</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Type de Document:</span>
                          <span className="font-medium">{analysisResult.documentType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date d'Émission:</span>
                          <span className="font-medium">{analysisResult.issueDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Statut:</span>
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Vérifié
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Résumé de l'Analyse</h4>
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-green-600">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Format du document valide
                        </div>
                        <div className="flex items-center text-sm text-green-600">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Éléments de sécurité détectés
                        </div>
                        <div className="flex items-center text-sm text-yellow-600">
                          <AlertCircle className="w-4 h-4 mr-2" />
                          Problèmes mineurs trouvés
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Issues and Recommendations */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-yellow-600">
                      <AlertCircle className="mr-2 h-5 w-5" />
                      Problèmes Trouvés
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.issues.map((issue, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {issue}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-green-600">
                      <CheckCircle className="mr-2 h-5 w-5" />
                      Recommandations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.recommendations.map((rec, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <span className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Action Buttons */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button onClick={handleDownloadReport} className="bg-green-600 hover:bg-green-700">
                      <Download className="mr-2 h-4 w-4" />
                      Télécharger Rapport Complet
                    </Button>
                    <Button onClick={handleViewDetails} variant="outline">
                      <Eye className="mr-2 h-4 w-4" />
                      Voir Analyse Détaillée
                    </Button>
                    <Link href="/agents">
                      <Button variant="outline">Trouver un Agent Expert</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Login Prompt Modal */}
          {showLoginPrompt && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <Card className="w-full max-w-md">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lock className="mr-2 h-5 w-5" />
                    Connexion Requise
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">
                    Pour télécharger les rapports et voir l'analyse détaillée, veuillez vous connecter à votre compte.
                  </p>
                  <div className="flex space-x-3">
                    <Link href="/login" className="flex-1">
                      <Button className="w-full bg-green-600 hover:bg-green-700">Se Connecter</Button>
                    </Link>
                    <Button variant="outline" onClick={() => setShowLoginPrompt(false)} className="flex-1">
                      Annuler
                    </Button>
                  </div>
                  <div className="text-center mt-4">
                    <p className="text-sm text-gray-600">
                      Pas de compte ?{" "}
                      <Link href="/signup" className="text-green-600 hover:underline">
                        Inscrivez-vous gratuitement
                      </Link>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Ad Space - Bottom */}
          <Card className="mt-8">
            <CardContent className="p-6">
              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border-2 border-dashed border-gray-300 p-6 text-center">
                <p className="text-lg font-medium text-gray-700 mb-2">🏛️ Partenaire Officiel</p>
                <p className="text-sm text-gray-600 mb-4">
                  Ministère des Affaires Foncières - République Démocratique du Congo
                </p>
                <Button variant="outline">En Savoir Plus</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
