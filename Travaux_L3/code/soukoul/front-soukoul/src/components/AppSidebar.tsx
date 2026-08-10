import { Home, Calendar, ClipboardList, User, LogOut, BookOpen, GraduationCap, BarChart3, Bell, ChevronUp } from "lucide-react"
import { NavLink, useLocation, useNavigate } from "react-router-dom"
import { useUserRole } from "@/contexts/UserRoleContext"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"

const teacherItems = [
  { title: "Tableau de bord", url: "/teacher/dashboard", icon: Home },
  { title: "Emploi du temps", url: "/teacher/schedule", icon: Calendar },
  { title: "Notes", url: "/teacher/grades", icon: ClipboardList },
  { title: "Devoirs", url: "/teacher/homework", icon: BookOpen },
  { title: "Calendrier", url: "/teacher/calendar", icon: Calendar },
  { title: "Statistiques", url: "/teacher/statistics", icon: BarChart3 },
]

const studentItems = [
  { title: "Tableau de bord", url: "/student/dashboard", icon: Home },
  { title: "Emploi du temps", url: "/student/schedule", icon: Calendar },
  { title: "Mes notes", url: "/student/grades", icon: ClipboardList },
  { title: "Devoirs", url: "/student/homework", icon: BookOpen },
  { title: "Calendrier", url: "/student/calendar", icon: Calendar },
]

export function AppSidebar() {
  const { state } = useSidebar()
  const location = useLocation()
  const navigate = useNavigate()
  const { role, profile, logout } = useUserRole()
  
  const currentPath = location.pathname
  const items = role === 'teacher' ? teacherItems : studentItems
  
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium" : "hover:bg-sidebar-accent text-white"
  
  const isCollapsed = state === "collapsed"

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleProfil = ()=>{
    navigate(`/${role}/profile`);
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <div className="p-4">
          <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
            {role === 'teacher' ? (
              <BookOpen className="h-6 w-6 text-sidebar-primary" />
            ) : (
              <GraduationCap className="h-6 w-6 text-sidebar-primary" />
            )}
            {!isCollapsed && (
              <div>
                <h2 className="font-bold text-lg text-sidebar-foreground">
                  École Secondaire - Soukoul
                </h2>
                <p className="text-xs text-sidebar-accent-foreground">
                  {role === 'teacher' ? 'Espace Enseignant' : 'Espace Élève'}
                </p>
              </div>
            )}
          </div>
        </div>

        <Separator className="bg-sidebar-border" />
        
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-accent-foreground">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={getNavCls}>
                      <item.icon className="mr-2 h-4 w-4 text-sidebar-accent-foreground"/>
                      {!isCollapsed && <span className="text-sidebar-accent-foreground">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton className="bg-sidebar-accent/50 hover:bg-sidebar-accent">
                    <p className="text-sm font-medium text-sidebar-foreground truncate">{profile.name}</p>
                    <p className="text-xs text-sidebar-foreground/70 truncate">{profile.email}</p>
                    <ChevronUp className="ml-auto" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side="top"
                  className="w-[--radix-popper-anchor-width]"
                >
                  <DropdownMenuItem>
                    <Button 
                        variant="default" 
                        className={`w-full  ${
                          isCollapsed ? 'justify-center px-2' : 'justify-start'
                        }`}
                        onClick={handleLogout}
                      >
                        <LogOut className={isCollapsed ? 'h-4 w-4' : 'mr-2 h-4 w-4'} />
                        {!isCollapsed && <span>Déconnexion</span>}
                    </Button>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Button 
                      variant="default"
                      className={`w-full ${isCollapsed ? 'justify-center px-2': 'justify-start'}`}
                      onClick={handleProfil}>
                      <User className={isCollapsed ? 'h-4 w-4':'mr-2 h-4 w-4'}/>
                      {!isCollapsed && <span>Profil</span>}
                    </Button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      {/* <SidebarFooter className="p-4">
        {!isCollapsed && profile && (
          <div className="mb-3 p-3 rounded-lg bg-sidebar-accent/50">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {profile.name}
            </p>
            <p className="text-xs text-sidebar-foreground/70 truncate">
              {profile.email}
            </p>
          </div>
        )}
        <Button 
          variant="ghost" 
          className={`w-full text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground ${
            isCollapsed ? 'justify-center px-2' : 'justify-start'
          }`}
          onClick={handleLogout}
        >
          <LogOut className={isCollapsed ? 'h-4 w-4' : 'mr-2 h-4 w-4'} />
          {!isCollapsed && <span>Déconnexion</span>}
        </Button>
      </SidebarFooter> */}
    </Sidebar>
  )
}
