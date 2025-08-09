import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, FileText, Users, Upload } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-background to-yellow-50 dark:from-green-950 dark:via-background dark:to-yellow-950">
      {/* Header */}
      <Header />

      {/* Ad Space - Top Banner */}
      <div className="bg-blue-50 dark:bg-blue-950 border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="bg-card rounded-lg border-2 border-dashed border-blue-300 dark:border-blue-700 p-4 text-center">
            <p className="text-sm text-blue-600 font-medium">📢 Espace Publicitaire - Banque & Assurance Foncière</p>
            <p className="text-xs text-blue-500">Contactez-nous pour vos annonces ciblées</p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="animate-fade-in-up">
            <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-100">
              Approuvé par 10 000+ Propriétaires Congolais
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Vérifiez Vos Titres
              <span className="text-green-600"> Fonciers</span>
              <br />
              en Toute Confiance
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Connectez-vous avec des agents fonciers certifiés et obtenez des rapports d'authenticité instantanés pour
              vos documents de propriété en RDC.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/upload">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg">
                  <Upload className="mr-2 h-5 w-5" />
                  Vérifier Maintenant
                </Button>
              </Link>
              <Link href="/agents">
                <Button size="lg" variant="outline" className="px-8 py-4 text-lg border-2">
                  <Users className="mr-2 h-5 w-5" />
                  Trouver un Agent
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ad Space - Sidebar */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 hidden xl:block">
        <div className="bg-white rounded-lg shadow-lg border p-4 w-48">
          <div className="text-center">
            <p className="text-xs font-medium text-muted-foreground mb-2">🏢 Publicité</p>
            <div className="bg-yellow-50 border-2 border-dashed border-yellow-300 rounded p-3">
              <p className="text-xs text-yellow-700">Cabinet d'Avocat Spécialisé</p>
              <p className="text-xs text-yellow-600">Droit Foncier RDC</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Pourquoi Choisir Affairefonciere.com ?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Notre plateforme combine une technologie de pointe avec l'expertise locale pour fournir une vérification
              complète des documents fonciers en RDC.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Vérification Instantanée</h3>
                <p className="text-muted-foreground">
                  Obtenez des scores d'authenticité et de propriété pour vos documents en quelques secondes grâce à
                  notre système d'analyse IA avancé.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Agents Certifiés</h3>
                <p className="text-muted-foreground">
                  Connectez-vous avec des agents fonciers vérifiés avec des évaluations et avis transparents de la
                  communauté congolaise.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Stockage Sécurisé</h3>
                <p className="text-muted-foreground">
                  Sauvegardez vos rapports de vérification de manière sécurisée dans le cloud pour référence future et
                  accès facile.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Ad Space - Middle Banner */}
      <section className="py-8 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
            <p className="text-lg font-medium text-muted-foreground mb-2">🏦 Espace Publicitaire Premium</p>
            <p className="text-sm text-muted-foreground">
              Banques, Assurances, Notaires - Atteignez votre clientèle cible
            </p>
            <Button variant="outline" className="mt-4">
              Réserver cet Espace
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Comment Ça Marche</h2>
            <p className="text-xl text-muted-foreground">Étapes simples pour vérifier vos documents fonciers</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Télécharger Documents</h3>
              <p className="text-muted-foreground">
                Téléchargez vos titres fonciers et documents de propriété en sécurité
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Analyse IA</h3>
              <p className="text-muted-foreground">Notre système analyse l'authenticité et les détails de propriété</p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Obtenir Rapport</h3>
              <p className="text-muted-foreground">Recevez des scores de vérification détaillés et des insights</p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Contacter Agents</h3>
              <p className="text-muted-foreground">Trouvez des agents certifiés pour une assistance supplémentaire</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-green-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Prêt à Vérifier Vos Documents ?</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers de propriétaires congolais qui font confiance à Affairefonciere.com pour leurs
            besoins de vérification de documents.
          </p>
          <Link href="/upload">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 text-lg">
              <Upload className="mr-2 h-5 w-5" />
              Commencer la Vérification
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-6 w-6 text-green-400" />
                <span className="text-xl font-bold">Affairefonciere.com</span>
              </div>
              <p className="text-muted-foreground">
                Plateforme sécurisée et fiable de vérification de documents fonciers en RDC.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Services</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/upload" className="hover:text-white">
                    Vérification Documents
                  </Link>
                </li>
                <li>
                  <Link href="/agents" className="hover:text-white">
                    Trouver Agents
                  </Link>
                </li>
                <li>
                  <Link href="/reports" className="hover:text-white">
                    Rapports
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Entreprise</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-white">
                    À Propos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Politique de Confidentialité
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-white">
                    Centre d'Aide
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Support Client
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Affairefonciere.com. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
