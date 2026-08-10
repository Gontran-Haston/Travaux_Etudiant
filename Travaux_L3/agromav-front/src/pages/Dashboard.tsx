import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Thermometer, Droplets, Sprout, Leaf } from "lucide-react"
import greenhouseHero from "@/assets/greenhouse-hero.jpg"
import SensorDataLive from "@/components/SensorDataLive"
import { useState } from "react"

export default function Dashboard() {

  const [dataEnsoleillement, setDataEnsoleillement] = useState(fetchRessources("http://localhost:8080/api/ensoleillement"));
  console.log(dataEnsoleillement);

  const [dataHumidity, setDataHumidity] = useState(fetchRessources("http://localhost:8080/api/humidity"));
  console.log(dataHumidity);

  const [dataFertilisants, setDataFertilisants] = useState(fetchRessources("http://localhost:8080/api/fertilisants"));
  console.log(dataFertilisants);

  const [dataLegumes, setDataLegumes] = useState(fetchRessources("http://localhost:8080/api/legumes"));
  console.log(dataLegumes);
  const stats = [
    {
      title: "Ensoleillement",
      value: "78%", //Dois consommer l'api sur le taux ensoleillement
      status: "optimal",
      icon: Thermometer,
      color: "text-warning"
    },
    {
      title: "Humidité Sol",
      value: "65%", //Dois consommer l'api sur le taux d'humidité du sol
      status: "bon",
      icon: Droplets,
      color: "text-info"
    },
    {
      title: "Fertilisants",
      value: "Normal", //Dois consommer l'api sur le fertilisant notament la remarque
      status: "stable",
      icon: Sprout,
      color: "text-success"
    },
    {
      title: "Légumes",
      value: "12 types", //Dois consommer l'api sur le nombre de type de légumes cultivés
      status: "actif",
      icon: Leaf,
      color: "text-primary"
    }
  ]

  const recentActivity = [
    "Arrosage automatique activé - Tomates",
    "Fertilisant ajouté - Zone A",
    "Température optimale atteinte",
    "Récolte programmée - Laitues"
  ]

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden shadow-medium">
        <img 
          src={greenhouseHero} 
          alt="Serre moderne avec légumes cultivés en hydroponie" 
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent flex items-center">
          <div className="p-8 text-white">
            <h1 className="text-4xl font-bold mb-2">Tableau de bord</h1>
            <p className="text-xl opacity-90">Vue d'ensemble de votre serre agricole</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-soft hover:shadow-medium transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <Badge variant="secondary" className="mt-2">
                {stat.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Données des capteurs en temps réel */}
      <SensorDataLive />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Activité Récente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">{activity}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>État des Zones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['Zone A - Tomates'].map((zone, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{zone}</span>
                  <Badge variant={index % 2 === 0 ? "default" : "secondary"}>
                    {index % 2 === 0 ? "Actif" : "Repos"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

async function fetchRessources(uriApi: string) {
  if (!uriApi) return;
  try {
    const response = await fetch(uriApi);
    console.log("Réponse de l'API reçue :", response);
    const data = await response.json();
    console.log("Données récupérées :", data);
    return data;    
  } catch (error) {
    console.error("Erreur lors de la récupération des données :", error);
  }
  // fetch(uriApi)
  //   .then(response => response.json())
  //   .then(data => {
  //     console.log("Données d'ensoleillement récupérées :", data);
  //     return data;
  //     // Traitez les données comme nécessaire
  //   })
  //   .catch(error => {
  //     console.error("Erreur lors de la récupération des données d'ensoleillement :", error);
  //   });
}