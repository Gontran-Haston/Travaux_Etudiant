import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, AlertTriangle, CheckCircle, Info, Trash } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { RSocketClient, Utf8Encoders } from 'rsocket-core';
import { useNotifications } from "@/context/NotificationsContext"



export default function Notifications() {
  const { toast } = useToast()
              
  // const [notifications, setNotifications] = useState([
  //   {
  //     id: 1,
  //     type: "warning",
  //     title: "Niveau d'humidité faible",
  //     message: "La zone A (Tomates) a un niveau d'humidité de 45%. Arrosage recommandé.",
  //     time: "Il y a 2 heures",
  //     read: false
  //   },
  //   {
  //     id: 2,
  //     type: "success",
  //     title: "Fertilisation terminée",
  //     message: "La fertilisation automatique de la zone B (Laitues) s'est terminée avec succès.",
  //     time: "Il y a 4 heures",
  //     read: false
  //   },
  //   {
  //     id: 3,
  //     type: "info",
  //     title: "Température optimale",
  //     message: "La température de la serre a atteint le niveau optimal de 22°C.",
  //     time: "Il y a 6 heures",
  //     read: true
  //   },
  //   {
  //     id: 4,
  //     type: "warning",
  //     title: "Maintenance programmée",
  //     message: "Maintenance du système d'arrosage programmée pour demain à 8h00.",
  //     time: "Hier",
  //     read: true
  //   },
  //   {
  //     id: 5,
  //     type: "success",
  //     title: "Récolte prête",
  //     message: "Les laitues de la zone B sont prêtes pour la récolte.",
  //     time: "Il y a 2 jours",
  //     read: true
  //   }
  // ])
  const { notifications, setNotifications } = useNotifications()
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    toast({
      title: "Notifications mises à jour",
      description: "Toutes les notifications ont été marquées comme lues.",
    })
  }

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
    toast({
      title: "Notification marquée comme lue",
      description: "La notification a été mise à jour.",
    })
  }

  const handleAction = (notification: any) => {
    setNotifications(prev => prev.filter(n => n.id !== notification.id))
    toast({
      title: "Notification supprimée",
      description: `La notification "${notification.title}" a été supprimée.`
    })
  }

  const openNotificationSettings = () => {
    toast({
      title: "Paramètres de notification",
      description: "Feature Realese --- Ouverture des paramètres de notification...",
    })
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-warning" />
      case "success":
        return <CheckCircle className="h-4 w-4 text-success" />
      case "info":
        return <Info className="h-4 w-4 text-info" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "warning":
        return "destructive"
      case "success":
        return "default"
      case "info":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
          <p className="text-muted-foreground">Alertes et mises à jour de votre serre</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="tweet" size="sm" onClick={markAllAsRead}>
            Marquer tout comme lu
          </Button>
          <Button size="sm" onClick={openNotificationSettings}>
            Paramètres
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {notifications.length === 0 && (
          <div className="flex items-center justify-center h-[60vh]">
            <span className="font-bold text-lg text-gray-500">
              Aucune notification disponible.
            </span>
          </div>
        )}
        {notifications.map((notification) => (
          <Card 
            key={notification.id} 
            className={`shadow-soft transition-all hover:shadow-medium ${
              !notification.read ? 'ring-2 ring-primary/20 bg-primary/5' : ''
            }`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  {getIcon(notification.type)}
                  <div>
                    <CardTitle className="text-base">{notification.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {notification.message}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {!notification.read && (
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  )}
                  <Badge variant={getBadgeVariant(notification.type)}>
                    {notification.type === 'warning' ? 'Attention' : 
                     notification.type === 'success' ? 'Succès' : 'Info'}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {notification.time}
                </span>
                <div className="flex space-x-2">
                  {!notification.read && (
                    <Button variant="tweet" size="sm" onClick={() => markAsRead(notification.id)}>
                      Marquer comme lu
                    </Button>
                  )}
                  <Button variant="destructive" size="sm" onClick={() => handleAction(notification)}>
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Paramètres de Notification</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Configurez vos préférences de notification pour recevoir les alertes importantes au bon moment.
          </p>
          <Button variant="outline" className="w-full" onClick={openNotificationSettings}>
            Configurer les Notifications
          </Button>
        </CardContent>
      </Card> */}
    </div>
  )
}