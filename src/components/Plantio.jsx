import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Sprout,
  MapPin,
  Calendar
} from 'lucide-react'
import axios from 'axios'

const Plantio = () => {
  const [beds, setBeds] = useState([])
  const [plantings, setPlantings] = useState([])
  const [vegetableTypes, setVegetableTypes] = useState([])
  const [showBedDialog, setShowBedDialog] = useState(false)
  const [showPlantingDialog, setShowPlantingDialog] = useState(false)
  const [selectedBed, setSelectedBed] = useState(null)
  const [loading, setLoading] = useState(true)

  const [bedForm, setBedForm] = useState({
    name: '',
    area_sqm: '',
    planting_capacity: ''
  })

  const [plantingForm, setPlantingForm] = useState({
    bed_id: '',
    vegetable_type_id: '',
    quantity: '',
    planting_date: '',
    estimated_harvest_date: '',
    observations: ''
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [bedsRes, plantingsRes, vegetableTypesRes] = await Promise.all([
        axios.get('/beds'),
        axios.get('/plantings'),
        axios.get('/vegetable-types')
      ])
      
      setBeds(bedsRes.data)
      setPlantings(plantingsRes.data)
      setVegetableTypes(vegetableTypesRes.data)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateBed = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/beds', bedForm)
      setBedForm({ name: '', area_sqm: '', planting_capacity: '' })
      setShowBedDialog(false)
      loadData()
    } catch (error) {
      console.error('Erro ao criar canteiro:', error)
    }
  }

  const handleCreatePlanting = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/plantings', plantingForm)
      setPlantingForm({
        bed_id: '',
        vegetable_type_id: '',
        quantity: '',
        planting_date: '',
        estimated_harvest_date: '',
        observations: ''
      })
      setShowPlantingDialog(false)
      loadData()
    } catch (error) {
      console.error('Erro ao criar plantio:', error)
    }
  }

  const getPlantingsForBed = (bedId) => {
    return plantings.filter(planting => planting.bed_id === bedId)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Plantado': return 'bg-blue-100 text-blue-800'
      case 'Em crescimento': return 'bg-yellow-100 text-yellow-800'
      case 'Pronto para colheita': return 'bg-green-100 text-green-800'
      case 'Colhido': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Plantio</h1>
          <p className="text-gray-600">Gerencie seus canteiros e plantios</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={showBedDialog} onOpenChange={setShowBedDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Novo Canteiro
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar Novo Canteiro</DialogTitle>
                <DialogDescription>
                  Adicione um novo canteiro para seus plantios
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateBed} className="space-y-4">
                <div>
                  <Label htmlFor="bed-name">Nome do Canteiro</Label>
                  <Input
                    id="bed-name"
                    value={bedForm.name}
                    onChange={(e) => setBedForm({ ...bedForm, name: e.target.value })}
                    placeholder="Ex: Canteiro A1"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="bed-area">Área (m²)</Label>
                  <Input
                    id="bed-area"
                    type="number"
                    step="0.1"
                    value={bedForm.area_sqm}
                    onChange={(e) => setBedForm({ ...bedForm, area_sqm: e.target.value })}
                    placeholder="Ex: 10.5"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="bed-capacity">Capacidade de Plantio</Label>
                  <Input
                    id="bed-capacity"
                    type="number"
                    value={bedForm.planting_capacity}
                    onChange={(e) => setBedForm({ ...bedForm, planting_capacity: e.target.value })}
                    placeholder="Ex: 50"
                    required
                  />
                </div>
                <Button type="submit" className="w-full">Criar Canteiro</Button>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={showPlantingDialog} onOpenChange={setShowPlantingDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Sprout className="h-4 w-4 mr-2" />
                Novo Plantio
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar Novo Plantio</DialogTitle>
                <DialogDescription>
                  Registre um novo plantio em um canteiro
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreatePlanting} className="space-y-4">
                <div>
                  <Label htmlFor="planting-bed">Canteiro</Label>
                  <select
                    id="planting-bed"
                    className="w-full p-2 border border-gray-300 rounded-md"
                    value={plantingForm.bed_id}
                    onChange={(e) => setPlantingForm({ ...plantingForm, bed_id: e.target.value })}
                    required
                  >
                    <option value="">Selecione um canteiro</option>
                    {beds.map((bed) => (
                      <option key={bed.id} value={bed.id}>
                        {bed.name} - {bed.area_sqm}m²
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="planting-vegetable">Tipo de Vegetal</Label>
                  <select
                    id="planting-vegetable"
                    className="w-full p-2 border border-gray-300 rounded-md"
                    value={plantingForm.vegetable_type_id}
                    onChange={(e) => setPlantingForm({ ...plantingForm, vegetable_type_id: e.target.value })}
                    required
                  >
                    <option value="">Selecione um vegetal</option>
                    {vegetableTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="planting-quantity">Quantidade</Label>
                  <Input
                    id="planting-quantity"
                    type="number"
                    value={plantingForm.quantity}
                    onChange={(e) => setPlantingForm({ ...plantingForm, quantity: e.target.value })}
                    placeholder="Ex: 30"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="planting-date">Data do Plantio</Label>
                  <Input
                    id="planting-date"
                    type="date"
                    value={plantingForm.planting_date}
                    onChange={(e) => setPlantingForm({ ...plantingForm, planting_date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="harvest-date">Data Estimada de Colheita</Label>
                  <Input
                    id="harvest-date"
                    type="date"
                    value={plantingForm.estimated_harvest_date}
                    onChange={(e) => setPlantingForm({ ...plantingForm, estimated_harvest_date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="planting-observations">Observações</Label>
                  <Input
                    id="planting-observations"
                    value={plantingForm.observations}
                    onChange={(e) => setPlantingForm({ ...plantingForm, observations: e.target.value })}
                    placeholder="Observações opcionais"
                  />
                </div>
                <Button type="submit" className="w-full">Criar Plantio</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Grid de canteiros */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {beds.map((bed) => {
          const bedPlantings = getPlantingsForBed(bed.id)
          
          return (
            <Card key={bed.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-green-600" />
                  <span>{bed.name}</span>
                </CardTitle>
                <CardDescription>
                  Área: {bed.area_sqm}m² | Capacidade: {bed.planting_capacity} plantas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Plantios ativos:</span>
                    <span className="font-medium">{bedPlantings.length}</span>
                  </div>
                  
                  {bedPlantings.length > 0 ? (
                    <div className="space-y-2">
                      {bedPlantings.slice(0, 3).map((planting) => (
                        <div key={planting.id} className="p-2 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">
                              {planting.vegetable_type_name}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(planting.status)}`}>
                              {planting.status}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 mt-1 text-xs text-gray-600">
                            <Calendar className="h-3 w-3" />
                            <span>Colheita: {planting.estimated_harvest_date}</span>
                          </div>
                        </div>
                      ))}
                      {bedPlantings.length > 3 && (
                        <p className="text-xs text-gray-500 text-center">
                          +{bedPlantings.length - 3} plantios
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                      Nenhum plantio ativo
                    </p>
                  )}
                  
                  <div className="flex space-x-2 pt-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => {
                        setPlantingForm({ ...plantingForm, bed_id: bed.id })
                        setShowPlantingDialog(true)
                      }}
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Plantar
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {beds.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum canteiro cadastrado
            </h3>
            <p className="text-gray-600 mb-4">
              Comece criando seu primeiro canteiro para gerenciar seus plantios
            </p>
            <Button onClick={() => setShowBedDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Criar Primeiro Canteiro
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default Plantio

