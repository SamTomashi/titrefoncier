"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Shield, Globe, Menu, LogOut, Settings, BarChart3, MapPin } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeSwitcher } from "./theme-switcher"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
  showAuthButtons?: boolean
  userInfo?: {
    name: string
    isLoggedIn: boolean
    userType?: "user" | "agent"
  }
}

export function Header({ showAuthButtons = true, userInfo }: HeaderProps) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Mock login state - in real app this would come from auth context
  const isLoggedIn = userInfo?.isLoggedIn ?? true
  const userName = userInfo?.name ?? "Jean Mukendi"
  const userType = userInfo?.userType ?? "user"

  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(path + "/")
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleLogout = () => {
    // Add logout logic here
    console.log("Logout clicked")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-green-600" />
            <span className="text-2xl font-bold text-foreground">Affairefonciere</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link
              href="/agents"
              className={`transition-colors ${
                isActive("/agents") && !pathname.includes("/dashboard")
                  ? "text-green-600 font-medium"
                  : "text-muted-foreground hover:text-green-600"
              }`}
            >
              Trouver Agents
            </Link>
            <Link
              href="/marketplace"
              className={`transition-colors ${
                isActive("/marketplace") ? "text-green-600 font-medium" : "text-muted-foreground hover:text-green-600"
              }`}
            >
              Acheter
            </Link>
            <Link
              href="/upload"
              className={`transition-colors ${
                isActive("/upload") ? "text-green-600 font-medium" : "text-muted-foreground hover:text-green-600"
              }`}
            >
              Vérifier Documents
            </Link>

            {/* Agent-specific navigation */}
            {isLoggedIn && userType === "agent" && (
              <Link
                href="/agents/dashboard"
                className={`transition-colors ${
                  isActive("/agents/dashboard")
                    ? "text-green-600 font-medium"
                    : "text-muted-foreground hover:text-green-600"
                }`}
              >
                Mon Tableau de Bord
              </Link>
            )}
          </nav>

          {/* Mobile Navigation */}
          <div className="lg:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/">Accueil</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/agents">Trouver Agents</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/marketplace">Acheter</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/upload">Vérifier Documents</Link>
                </DropdownMenuItem>
                {isLoggedIn && userType === "user" && (
                  <>
                    <DropdownMenuItem asChild>
                      <Link href="/reports">Mes Rapports</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/portfolio">Mon Portefeuille</Link>
                    </DropdownMenuItem>
                  </>
                )}
                {isLoggedIn && userType === "agent" && (
                  <DropdownMenuItem asChild>
                    <Link href="/agents/dashboard">Mon Tableau de Bord</Link>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center space-x-3">
            <ThemeSwitcher />
            <Button variant="ghost" size="sm" className="flex items-center space-x-1">
              <Globe className="h-4 w-4" />
              <span>FR</span>
            </Button>

            {showAuthButtons && (
              <>
                {isLoggedIn ? (
                  <div className="flex items-center space-x-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost">{userName}</Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel className="font-normal">
                          <div className="flex flex-col space-y-1">
                            <p className="text-sm font-medium leading-none">{userName}</p>
                            <p className="text-xs leading-none text-muted-foreground">
                              {userType === "agent" ? "Agent Immobilier" : "Utilisateur"}
                            </p>
                          </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {userType === "user" && (
                          <>
                            <DropdownMenuItem asChild>
                              <Link href="/portfolio" className="flex items-center">
                                <MapPin className="mr-2 h-4 w-4" />
                                <span>Mon Portefeuille</span>
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href="/reports" className="flex items-center">
                                <BarChart3 className="mr-2 h-4 w-4" />
                                <span>Mes Rapports</span>
                              </Link>
                            </DropdownMenuItem>
                          </>
                        )}
                        {userType === "agent" && (
                          <DropdownMenuItem asChild>
                            <Link href="/agents/dashboard" className="flex items-center">
                              <BarChart3 className="mr-2 h-4 w-4" />
                              <span>Tableau de Bord</span>
                            </Link>
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Settings className="mr-2 h-4 w-4" />
                          <span>Paramètres</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleLogout}>
                          <LogOut className="mr-2 h-4 w-4" />
                          <span>Se Déconnecter</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ) : (
                  <>
                    <Link href="/login">
                      <Button variant="ghost">Se Connecter</Button>
                    </Link>
                    <Link href="/signup">
                      <Button className="bg-green-600 hover:bg-green-700 text-white">Commencer</Button>
                    </Link>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
