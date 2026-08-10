import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function VegetableForm() {
  const [open, setOpen] = useState(false)
  const { toast } = useToast()
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [plantingDepth, setPlantingDepth] = useState([2])
  const [spacing, setSpacing] = useState([15])
  const [growthTime, setGrowthTime] = useState([60])
  const [minTemp, setMinTemp] = useState([15])
  const [maxTemp, setMaxTemp] = useState([25])
  const [humidity, setHumidity] = useState([70])
  const [sunlight, setSunlight] = useState([6])
  const [waterFrequency, setWaterFrequency] = useState([2])
  const [phLevel, setPhLevel] = useState([6.5])
  const [needsSupport, setNeedsSupport] = useState(false)
  const [companions, setCompanions] = useState("")
  const [antagonists, setAntagonists] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim()) {
      toast({
        title: "Erreur",
        description: "Le nom du légume est requis.",
        variant: "destructive"
      })
      return
    }

    // Simulation de la création du légume
    const newVegetable = {
      name,
      description,
      category,
      plantingDepth: plantingDepth[0],
      spacing: spacing[0],
      growthTime: growthTime[0],
      minTemp: minTemp[0],
      maxTemp: maxTemp[0],
      humidity: humidity[0],
      sunlight: sunlight[0],
      waterFrequency: waterFrequency[0],
      phLevel: phLevel[0],
      needsSupport,
      companions,
      antagonists
    }

    console.log("Nouveau légume créé:", newVegetable)
    
    toast({
      title: "Légume créé avec succès!",
      description: `${name} a été ajouté à votre catalogue de légumes.`,
    })
    
    // Réinitialiser le formulaire
    setName("")
    setDescription("")
    setCategory("")
    setPlantingDepth([2])
    setSpacing([15])
    setGrowthTime([60])
    setMinTemp([15])
    setMaxTemp([25])
    setHumidity([70])
    setSunlight([6])
    setWaterFrequency([2])
    setPhLevel([6.5])
    setNeedsSupport(false)
    setCompanions("")
    setAntagonists("")
    
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Créer un nouveau légume
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Créer un nouveau légume</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Informations générales */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Informations générales</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Nom du légume</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Tomate cerise"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="category">Catégorie</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner une catégorie" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fruits">Fruits</SelectItem>
                      <SelectItem value="legumes-feuilles">Légumes-feuilles</SelectItem>
                      <SelectItem value="legumes-racines">Légumes-racines</SelectItem>
                      <SelectItem value="aromatiques">Aromatiques</SelectItem>
                      <SelectItem value="legumineuses">Légumineuses</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Description du légume et conseils de culture..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Paramètres de plantation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Paramètres de plantation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Profondeur de plantation: {plantingDepth[0]} cm</Label>
                  <Slider
                    value={plantingDepth}
                    onValueChange={setPlantingDepth}
                    max={10}
                    min={0.5}
                    step={0.5}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label>Espacement entre plants: {spacing[0]} cm</Label>
                  <Slider
                    value={spacing}
                    onValueChange={setSpacing}
                    max={100}
                    min={5}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label>Temps de croissance: {growthTime[0]} jours</Label>
                  <Slider
                    value={growthTime}
                    onValueChange={setGrowthTime}
                    max={200}
                    min={20}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="support">Nécessite un tuteur</Label>
                  <Switch
                    id="support"
                    checked={needsSupport}
                    onCheckedChange={setNeedsSupport}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Conditions environnementales */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Conditions environnementales</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Température min: {minTemp[0]}°C</Label>
                  <Slider
                    value={minTemp}
                    onValueChange={setMinTemp}
                    max={30}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label>Température max: {maxTemp[0]}°C</Label>
                  <Slider
                    value={maxTemp}
                    onValueChange={setMaxTemp}
                    max={40}
                    min={10}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label>Humidité optimale: {humidity[0]}%</Label>
                  <Slider
                    value={humidity}
                    onValueChange={setHumidity}
                    max={100}
                    min={30}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label>Exposition solaire: {sunlight[0]}h/jour</Label>
                  <Slider
                    value={sunlight}
                    onValueChange={setSunlight}
                    max={12}
                    min={2}
                    step={1}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Soins et maintenance */}
            {/* <Card>
              <CardHeader>
                <CardTitle className="text-lg">Soins et maintenance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Fréquence d'arrosage: {waterFrequency[0]} fois/semaine</Label>
                  <Slider
                    value={waterFrequency}
                    onValueChange={setWaterFrequency}
                    max={7}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label>pH optimal: {phLevel[0]}</Label>
                  <Slider
                    value={phLevel}
                    onValueChange={setPhLevel}
                    max={8}
                    min={5}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label htmlFor="companions">Plantes compagnes</Label>
                  <Input
                    id="companions"
                    value={companions}
                    onChange={(e) => setCompanions(e.target.value)}
                    placeholder="Ex: Basilic, Œillet d'Inde"
                  />
                </div>

                <div>
                  <Label htmlFor="antagonists">Plantes incompatibles</Label>
                  <Input
                    id="antagonists"
                    value={antagonists}
                    onChange={(e) => setAntagonists(e.target.value)}
                    placeholder="Ex: Fenouil, Chou"
                  />
                </div>
              </CardContent>
            </Card> */}
          </div>

          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button type="button" variant="tweet" onClick={() => setOpen(false)}>
              Annuler
            </Button>
            <Button type="submit">
              Créer le légume
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}