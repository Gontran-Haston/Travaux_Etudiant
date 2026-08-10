import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Thermometer, Droplets, Sun, Wind, Activity, RefreshCw } from "lucide-react"
import { subscribeSensorStream } from "@/js/rs.js"

interface SensorData {
  id: string
  name: string
  value: number
  unit: string
  status: "normal" | "warning" | "critical"
  icon: React.ComponentType<any>
  lastUpdate: Date
}

export default function SensorDataLive() {
  const [sensors, setSensors] = useState<SensorData[]>([
    {
      id: "temp",
      name: "Température",
      value: 22.5,
      unit: "°C",
      status: "normal",
      icon: Thermometer,
      lastUpdate: new Date()
    },
    {
      id: "humidity",
      name: "Humidité",
      value: 68,
      unit: "%",
      status: "normal",
      icon: Droplets,
      lastUpdate: new Date()
    },
    {
      id: "light",
      name: "Luminosité",
      value: 75,
      unit: "%",
      status: "normal",
      icon: Sun,
      lastUpdate: new Date()
    },
    {
      id: "airflow",
      name: "Ventilation",
      value: 45,
      unit: "%",
      status: "warning",
      icon: Wind,
      lastUpdate: new Date()
    }
  ])

  const [isRefreshing, setIsRefreshing] = useState(false)

  // useEffect(() => {
  //   // Pour chaque capteur, on s'abonne à son flux RSocket
  //   const unsubscribers: (() => void)[] = [];

  //   const updateSensor = (id: string, value: number) => {
  //     setSensors(prev =>
  //       prev.map(sensor =>
  //         sensor.id === id
  //           ? {
  //               ...sensor,
  //               value,
  //               status: getStatusFromValue(sensor.id, value),
  //               lastUpdate: new Date()
  //             }
  //           : sensor
  //       )
  //     );
  //   };

  //   // Routes à adapter selon ton backend RSocket
  //   const routes = [
  //     { id: "temp", route: "sensor.temperature" },
  //     { id: "humidity", route: "sensor.humidity" },
  //     { id: "light", route: "sensor.light" },
  //     // Ajoute d'autres routes si besoin
  //   ];

  //   routes.forEach(({ id, route }) => {
  //     subscribeSensorStream(
  //       route,
  //       (data) => {
  //         // data doit contenir la valeur du capteur
  //         updateSensor(id, data.value);
  //       },
  //       (err) => {
  //         console.error(`Erreur RSocket pour ${id}:`, err);
  //       }
  //     );
  //   });

  //   // Pas de désabonnement natif avec rsocket-js, mais tu peux gérer un flag isMounted si besoin

  //   // Pas de clearInterval ici, car plus de simulation

  //   // eslint-disable-next-line
  // }, []);

  // Simulation de données en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prevSensors => 
        prevSensors.map(sensor => ({
          ...sensor,
          value: generateRealisticValue(sensor.id, sensor.value),
          status: getStatusFromValue(sensor.id, sensor.value),
          lastUpdate: new Date()
        }))
      )
    }, 3000) // Mise à jour toutes les 3 secondes

    return () => clearInterval(interval)
  }, [])

  const generateRealisticValue = (sensorId: string, currentValue: number): number => {
    const variation = (Math.random() - 0.5) * 2 // Variation de -1 à +1
    
    switch (sensorId) {
      case "temp":
        return Math.max(18, Math.min(30, currentValue + variation * 0.5))
      case "humidity":
        return Math.max(40, Math.min(90, currentValue + variation * 2))
      case "light":
        return Math.max(0, Math.min(100, currentValue + variation * 3))
      case "airflow":
        return Math.max(20, Math.min(80, currentValue + variation * 2))
      default:
        return currentValue
    }
  }

  const getStatusFromValue = (sensorId: string, value: number): "normal" | "warning" | "critical" => {
    switch (sensorId) {
      case "temp":
        if (value < 20 || value > 28) return "warning"
        if (value < 18 || value > 30) return "critical"
        return "normal"
      case "humidity":
        if (value < 50 || value > 80) return "warning"
        if (value < 40 || value > 90) return "critical"
        return "normal"
      case "light":
        if (value < 60) return "warning"
        if (value < 40) return "critical"
        return "normal"
      case "airflow":
        if (value < 40) return "warning"
        if (value < 30) return "critical"
        return "normal"
      default:
        return "normal"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "text-success"
      case "warning":
        return "text-warning" 
      case "critical":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "normal":
        return "default"
      case "warning":
        return "secondary"
      case "critical":
        return "destructive"
      default:
        return "outline"
    }
  }

//   const refreshData = async () => {
//   setIsRefreshing(true)
//   try {
//     // Exemple d'appel API REST pour chaque capteur
//     const [temp, humidity, light] = await Promise.all([
//       fetch("/api/sensor/temperature").then(res => res.json()),
//       fetch("/api/sensor/humidity").then(res => res.json()),
//       fetch("/api/sensor/light").then(res => res.json()),
//     ]);
//     setSensors(prevSensors =>
//       prevSensors.map(sensor => {
//         let value = sensor.value;
//         if (sensor.id === "temp") value = temp.value;
//         if (sensor.id === "humidity") value = humidity.value;
//         if (sensor.id === "light") value = light.value;
//         return {
//           ...sensor,
//           value,
//           status: getStatusFromValue(sensor.id, value),
//           lastUpdate: new Date()
//         }
//       })
//     );
//   } catch (e) {
//     // gestion d'erreur
//   }
//   setIsRefreshing(false)
// }

  const refreshData = async () => {
    setIsRefreshing(true)
    // Simulation d'un appel API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setSensors(prevSensors => 
      prevSensors.map(sensor => ({
        ...sensor,
        value: generateRealisticValue(sensor.id, sensor.value),
        status: getStatusFromValue(sensor.id, sensor.value),
        lastUpdate: new Date()
      }))
    )
    setIsRefreshing(false)
  }

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-primary" />
            <span>Données Capteurs - Temps Réel</span>
          </CardTitle>
          <Button 
            variant="tweet" 
            size="sm" 
            onClick={refreshData}
            disabled={isRefreshing}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Actualiser
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sensors.map((sensor) => {
            const IconComponent = sensor.icon
            return (
              <div key={sensor.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <IconComponent className={`h-5 w-5 ${getStatusColor(sensor.status)}`} />
                  <div>
                    <p className="font-medium">{sensor.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Mis à jour: {sensor.lastUpdate.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">
                    {sensor.value.toFixed(1)}{sensor.unit}
                  </p>
                  <Badge variant={getStatusBadge(sensor.status)} className="text-xs">
                    {sensor.status === "normal" ? "Normal" : 
                     sensor.status === "warning" ? "Attention" : "Critique"}
                  </Badge>
                </div>
              </div>
            )
          })}
        </div>
        
        <div className="mt-4 p-3 bg-muted/20 rounded-lg">
          <p className="text-sm text-muted-foreground">
            💡 <strong>Note - Agromav:</strong> Bien vouloir vous informer sur l'état de vos capteurs.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}