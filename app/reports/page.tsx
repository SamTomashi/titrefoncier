"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, FileText, Download, Eye, Search, Filter, Calendar, MoreVertical, Trash2, Share } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/header"

const mockReports = [
  {
    id: 1,
    documentName: "Certificate of Occupancy - Lagos Property",
    uploadDate: "2024-01-15",
    ownershipScore: 92,
    authenticityScore: 88,
    status: "Verified",
    documentType: "Certificate of Occupancy",
    location: "Lagos, Nigeria",
  },
  {
    id: 2,
    documentName: "Deed of Assignment - Abuja Land",
    uploadDate: "2024-01-10",
    ownershipScore: 85,
    authenticityScore: 91,
    status: "Verified",
    documentType: "Deed of Assignment",
    location: "Abuja, Nigeria",
  },
  {
    id: 3,
    documentName: "Survey Plan - Port Harcourt",
    uploadDate: "2024-01-08",
    ownershipScore: 78,
    authenticityScore: 82,
    status: "Needs Review",
    documentType: "Survey Plan",
    location: "Port Harcourt, Nigeria",
  },
  {
    id: 4,
    documentName: "Power of Attorney - Kano Property",
    uploadDate: "2024-01-05",
    ownershipScore: 94,
    authenticityScore: 96,
    status: "Verified",
    documentType: "Power of Attorney",
    location: "Kano, Nigeria",
  },
]

export default function ReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [typeFilter, setTypeFilter] = useState("")

  const filteredReports = mockReports.filter((report) => {
    const matchesSearch =
      report.documentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !statusFilter || report.status === statusFilter
    const matchesType = !typeFilter || report.documentType === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Verified":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Verified</Badge>
      case "Needs Review":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Needs Review</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Use consistent header */}
      <Header userInfo={{ name: "Jean", isLoggedIn: true, userType: "user" }} />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Mes Rapports</h1>
            <p className="text-xl text-gray-600">Voir et gérer vos rapports de vérification de documents</p>
          </div>
          <Link href="/upload">
            <Button className="bg-blue-600 hover:bg-blue-700 mt-4 md:mt-0">
              <FileText className="mr-2 h-4 w-4" />
              Vérifier Nouveau Document
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Rapports</p>
                  <p className="text-3xl font-bold text-gray-900">{mockReports.length}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Vérifiés</p>
                  <p className="text-3xl font-bold text-green-600">
                    {mockReports.filter((r) => r.status === "Verified").length}
                  </p>
                </div>
                <Shield className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">À Réviser</p>
                  <p className="text-3xl font-bold text-yellow-600">
                    {mockReports.filter((r) => r.status === "Needs Review").length}
                  </p>
                </div>
                <Eye className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Score Moyen</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {Math.round(
                      mockReports.reduce((acc, r) => acc + (r.ownershipScore + r.authenticityScore) / 2, 0) /
                        mockReports.length,
                    )}
                    %
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher rapports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous Statuts</SelectItem>
                  <SelectItem value="Verified">Verified</SelectItem>
                  <SelectItem value="Needs Review">Needs Review</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Type de Document" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous Types</SelectItem>
                  <SelectItem value="Certificate of Occupancy">Certificate of Occupancy</SelectItem>
                  <SelectItem value="Deed of Assignment">Deed of Assignment</SelectItem>
                  <SelectItem value="Survey Plan">Survey Plan</SelectItem>
                  <SelectItem value="Power of Attorney">Power of Attorney</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Appliquer Filtres
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <div className="space-y-4">
          {filteredReports.map((report) => (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{report.documentName}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(report.uploadDate).toLocaleDateString()}
                          </span>
                          <span>{report.documentType}</span>
                          <span>{report.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(report.status)}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              Voir Détails
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" />
                              Télécharger Rapport
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share className="mr-2 h-4 w-4" />
                              Partager Rapport
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Supprimer Rapport
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Score de Propriété</span>
                          <span className={`font-bold ${getScoreColor(report.ownershipScore)}`}>
                            {report.ownershipScore}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              report.ownershipScore >= 90
                                ? "bg-green-500"
                                : report.ownershipScore >= 70
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                            style={{ width: `${report.ownershipScore}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Score d'Authenticité</span>
                          <span className={`font-bold ${getScoreColor(report.authenticityScore)}`}>
                            {report.authenticityScore}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              report.authenticityScore >= 90
                                ? "bg-green-500"
                                : report.authenticityScore >= 70
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                            style={{ width: `${report.authenticityScore}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 mt-4 lg:mt-0 lg:ml-6">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      Voir Rapport
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Download className="mr-2 h-4 w-4" />
                      Télécharger
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredReports.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">Aucun rapport trouvé</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || statusFilter || typeFilter
                  ? "Essayez d'ajuster vos critères de recherche ou filtres."
                  : "Vous n'avez pas encore téléchargé de documents."}
              </p>
              <Link href="/upload">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <FileText className="mr-2 h-4 w-4" />
                  Télécharger Votre Premier Document
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
