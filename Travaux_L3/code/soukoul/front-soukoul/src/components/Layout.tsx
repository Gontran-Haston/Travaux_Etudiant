import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"
import { useLocation } from "react-router-dom"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Home, Calendar, ClipboardList, User, BookOpen, GraduationCap, Bell } from "lucide-react"
import { useUserRole } from "@/contexts/UserRoleContext"
import { Badge } from "@/components/ui/badge"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { role } = useUserRole()
  
  // Mock unread notifications count
  const unreadNotifications = 3
  
  const getPageInfo = (pathname: string) => {
    if (pathname.includes('/dashboard')) return { name: 'Tableau de bord', icon: Home }
    if (pathname.includes('/schedule')) return { name: 'Emploi du temps', icon: Calendar }
    if (pathname.includes('/grades')) return { name: role === 'teacher' ? 'Notes' : 'Mes notes', icon: ClipboardList }
    if (pathname.includes('/homework')) return { name: 'Devoirs', icon: BookOpen }
    if (pathname.includes('/calendar')) return { name: 'Calendrier', icon: Calendar }
    if (pathname.includes('/statistics')) return { name: 'Statistiques', icon: ClipboardList }
    if (pathname.includes('/notifications')) return { name: 'Notifications', icon: Bell }
    if (pathname.includes('/profile')) return { name: 'Mon profil', icon: User }
    return { name: 'Tableau de bord', icon: Home }
  }

  const currentPageInfo = getPageInfo(location.pathname)
  const CurrentIcon = currentPageInfo.icon
  
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background to-muted">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center justify-between border-b bg-card/80 backdrop-blur-sm px-4">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-foreground hover:bg-secondary transition-colors" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    {role === 'teacher' ? (
                      <BookOpen className="h-4 w-4 text-primary" />
                    ) : (
                      <GraduationCap className="h-4 w-4 text-accent" />
                    )}
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <CurrentIcon className="h-4 w-4 text-muted-foreground" />
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-foreground font-medium">
                      {currentPageInfo.name}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <div className="flex items-center gap-4">
              <h1 className="font-semibold text-foreground hidden sm:block">
                {role === 'teacher' ? 'Espace Enseignant' : 'Espace Élève'}
              </h1>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => navigate('/notifications')}
              >
                <Bell className="h-5 w-5" />
                {unreadNotifications > 0 && (
                  <Badge 
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-destructive"
                  >
                    {unreadNotifications}
                  </Badge>
                )}
              </Button>
            </div>
          </header>
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}