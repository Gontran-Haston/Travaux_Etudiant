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
import { Home, Settings, Bell } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useNavigate } from "react-router-dom"
import { useNotifications } from "@/context/NotificationsContext"

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  
  // Simulation du nombre de notifications non lues
  const { notifications } = useNotifications()
  const unreadNotifications = notifications.filter(n => !n.read).length
  
  const getPageInfo = (pathname: string) => {
    switch (pathname) {
      case '/':
        return { name: 'Tableau de bord', icon: Home }
      case '/settings':
        return { name: 'Paramètres', icon: Settings }
      case '/notifications':
        return { name: 'Notifications', icon: Bell }
      default:
        return { name: 'Tableau de bord', icon: Home }
    }
  }

  const currentPageInfo = getPageInfo(location.pathname)
  const CurrentIcon = currentPageInfo.icon
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background to-muted">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center justify-between border-b bg-sidebar/80 backdrop-blur-sm px-4">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <CurrentIcon className="h-4 w-4 text-sidebar-foreground" />
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-sidebar-foreground font-medium">
                      {currentPageInfo.name}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <button
                  onClick={() => navigate('/notifications')}
                  className="p-2 rounded-lg bg-sidebar-primary/10 hover:bg-sidebar-primary/20 transition-colors"
                >
                  <Bell className="h-5 w-5 text-sidebar-foreground" />
                </button>
                {unreadNotifications > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                  >
                    {unreadNotifications}
                  </Badge>
                )}
              </div>
              <h1 className="font-semibold text-sidebar-foreground">Contrôle de Serre Agricole</h1>
            </div>
          </header>
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}