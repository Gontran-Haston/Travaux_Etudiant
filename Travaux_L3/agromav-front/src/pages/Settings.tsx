import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import VegetableForm from "@/components/VegetableForm"
import { useToast } from "@/hooks/use-toast"

export default function Settings() {
  const [sunlight, setSunlight] = useState([75])
  const [soilMoisture, setSoilMoisture] = useState([65])
  const [temperature, setTemperature] = useState([22])
  const [autoWatering, setAutoWatering] = useState(true)
  const [autoFertilizer, setAutoFertilizer] = useState(false)
  const { toast } = useToast()

  const handleSave = () => {
    // Simulation de la sauvegarde des paramètres
    toast({
      title: "Paramètres sauvegardés",
      description: "Vos paramètres de serre ont été mis à jour avec succès.",
    })
  }

  const handleCancel = () => {
    // Réinitialiser aux valeurs par défaut
    setSunlight([75])
    setSoilMoisture([65])
    setTemperature([22])
    setAutoWatering(true)
    setAutoFertilizer(false)
    toast({
      title: "Modifications annulées",
      description: "Les paramètres ont été remis à leurs valeurs précédentes.",
      variant: "destructive"
    })
  }

  const vegetables = [
    "Tomates", "Laitues", "Carottes", "Radis", "Épinards", 
    "Basilic", "Persil", "Coriandre", "Courgettes", "Concombres"
  ]

  const selectedVegetables = ["Tomates", "Laitues", "Basilic", "Carottes"]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Paramètres</h1>
        <p className="text-muted-foreground">Configuration de votre serre agricole</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Paramètres Environnementaux */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>🌤️</span>
              <span>Paramètres Environnementaux</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="sunlight">Taux d'ensoleillement: {sunlight[0]}%</Label>
              <Slider
                id="sunlight"
                value={sunlight}
                onValueChange={setSunlight}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="moisture">Humidité du sol: {soilMoisture[0]}%</Label>
              <Slider
                id="moisture"
                value={soilMoisture}
                onValueChange={setSoilMoisture}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="temperature">Température: {temperature[0]}°C</Label>
              <Slider
                id="temperature"
                value={temperature}
                onValueChange={setTemperature}
                min={15}
                max={35}
                step={1}
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>

        {/* Composition du Sol */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>🌱</span>
              <span>Composition du Sol</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="soil-type">Type de sol</Label>
              <Select defaultValue="limoneux">
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner le type de sol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="argileux">Argileux</SelectItem>
                  <SelectItem value="sableux">Sableux</SelectItem>
                  <SelectItem value="limoneux">Limoneux</SelectItem>
                  <SelectItem value="humifere">Humifère</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="fertilizer">Type de fertilisant</Label>
              <Select defaultValue="organique">
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner le fertilisant" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="organique">Organique</SelectItem>
                  <SelectItem value="mineral">Minéral</SelectItem>
                  <SelectItem value="compost">Compost</SelectItem>
                  <SelectItem value="liquide">Liquide</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="auto-fertilizer">Fertilisation automatique</Label>
              <Switch 
                id="auto-fertilizer"
                checked={autoFertilizer}
                onCheckedChange={setAutoFertilizer}
              />
            </div>
          </CardContent>
        </Card>

        {/* Légumes Cultivés */}
        <Card className="shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span>🥬</span>
                <span>Légumes Cultivés</span>
              </div>
              <VegetableForm />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label>Légumes sélectionnés ({selectedVegetables.length})</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedVegetables.map((vegetable, index) => (
                    <Badge key={index} variant="default" className="bg-success text-success-foreground">
                      {vegetable}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <Label>Légumes disponibles</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {vegetables.filter(v => !selectedVegetables.includes(v)).map((vegetable, index) => (
                    <Badge key={index} variant="outline" className="cursor-pointer hover:bg-muted">
                      {vegetable}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Automatisation */}
        <Card className="shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>⚙️</span>
              <span>Automatisation</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-watering">Arrosage automatique</Label>
                  <p className="text-sm text-muted-foreground">Arroser selon l'humidité du sol</p>
                </div>
                <Switch 
                  id="auto-watering"
                  checked={autoWatering}
                  onCheckedChange={setAutoWatering}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="alerts">Alertes par notification</Label>
                  <p className="text-sm text-muted-foreground">Recevoir des alertes importantes</p>
                </div>
                <Switch id="alerts" defaultChecked />
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-6 pt-4 border-t">
              <Button variant="outline" onClick={handleCancel}>Annuler</Button>
              <Button onClick={handleSave}>Sauvegarder</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}