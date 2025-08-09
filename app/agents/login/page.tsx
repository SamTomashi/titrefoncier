"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"

export default function AgentLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate agent login
    if (email && password) {
      // In a real app, you'd validate credentials here
      router.push("/agents/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showAuthButtons={false} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <Link href="/agents" className="flex items-center text-gray-600 hover:text-green-600 mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux Agents
          </Link>

          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Connexion Agent</CardTitle>
              <p className="text-gray-600">Accédez à votre tableau de bord professionnel</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email Professionnel</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="marie.kabila@affairefonciere.com"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="password">Mot de Passe</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                  Se Connecter
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Pas encore agent certifié?{" "}
                  <Link href="/agents/register" className="text-green-600 hover:underline">
                    Devenir Agent
                  </Link>
                </p>
              </div>

              {/* Demo credentials */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm font-medium text-blue-800 mb-2">Démo - Utilisez ces identifiants:</p>
                <p className="text-xs text-blue-600">Email: marie.kabila@affairefonciere.com</p>
                <p className="text-xs text-blue-600">Mot de passe: demo123</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
