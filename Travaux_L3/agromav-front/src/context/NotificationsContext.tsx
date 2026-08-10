import React, { createContext, useContext, useState, useEffect } from "react";

type Notification = {
  id: number
  type: string
  title: string
  message: string
  time: string
  read: boolean
}

type NotificationsContextType = {
  notifications: Notification[]
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined)

export const NotificationsProvider = ({ children }: { children: React.ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const updateNotifications = (newNotifications: Notification[]) => {
    setNotifications(prev => [...newNotifications, ...prev])
  }

  return (
    <NotificationsContext.Provider value={{ notifications, setNotifications }}>
      {children}
    </NotificationsContext.Provider>
  )
}

export const useNotifications = () => {
  const context = useContext(NotificationsContext)
  if (!context) throw new Error("useNotifications must be used within NotificationsProvider")
  return context
}