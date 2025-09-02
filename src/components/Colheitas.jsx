import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar,
  Harvest,
  Clock,
  CheckCircle,
  AlertCircle,
  Package
} from 'lucide-react'
import axios from 'axios'

const Colheitas = () => {
  const [harvestCalendar, setHarvestCalendar] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHarvestCalendar()
  }, [])

  const loadHarvestCalendar = async () => {
    try {
      const response = await axios.get('/plantings/harvest-calendar')
      setHarvestCalendar(response.data)
    } catch (error) {
      console.error('Erro ao carregar calendário de colheitas:', error)
      // Dados de exemplo para demonstração
      setHarvestCalendar({
        '2025-09-01': [
          {
            id: 1,
            vegetable_type_name: 'Alface Lisa',
            quantity: 30,
            status: 'Pronto para colheita',
            days_until_harvest: 0,
            bed_id: 1
          }
        ],
        '2025-09-02': [
          {
            id: 2,
            vegetable_type_name: 'Rúcula',
            quantity: 25,
            status: 'Pronto para colheita',
            days_until_harvest: 1,
            bed_id: 2
          }
        ],
        '2025-09-05': [
          {
            id: 3,
            vegetable_type_name: 'Cebolinha',
            quantity: 40,
            status: 'Em crescimento',
            days_until_harvest: 4,
            bed_id: 3
          }
        ]
      })
    } finally {
      setLoading(false)
    }
  }

  const markAsHarvested = async (plantingId) => {
    try {
      await axios.put(`/plantings/${plantingId}`, {
        status: 'Colhido',
        actual_harvest_date: new Date().toISOString().split('T')[0]
      })
      loadHarvestCalendar()
    } catch (error) {
      console.error('Erro ao marcar como colhido:', error)
    }
  }

  const getDaysUntilHarvestColor = (days) => {
    if (days <= 0) return 'bg-red-100 text-red-800'
    if (days <= 3) return 'bg-orange-100 text-orange-800'
    if (days <= 7) return 'bg-yellow-100 text-yellow-800'
    return 'bg-green-100 text-green-800'
  }

  const getDaysUntilHarvestText = (days) => {
    if (days <= 0) return 'Hoje'
    if (days === 1) return 'Amanhã'
    return `${days} dias`
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pronto para colheita':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Em crescimento':
        return <Clock className="h-4 w-4 text-yellow-600" />
      default:
        return <Package className="h-4 w-4 text-gray-600" />
    }
  }

  // Organizar plantios por categorias de tempo
  const organizeByTimeCategory = () => {
    const categories = {
      today: [],
      next3Days: [],
      next10Days: [],
      inProduction: []
    }

    Object.entries(harvestCalendar).forEach(([date, plantings]) => {
      plantings.forEach(planting => {
        const days = planting.days_until_harvest
        
        if (days <= 0) {
          categories.today.push({ ...planting, date })
        } else if (days <= 3) {
          categories.next3Days.push({ ...planting, date })
        } else if (days <= 10) {
          categories.next10Days.push({ ...planting, date })
        } else {
          categories.inProduction.push({ ...planting, date })
        }
      })
    })

    return categories
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
      </div>
    )
  }

  const categories = organizeByTimeCategory()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestão de Colheitas</h1>
        <p className="text-gray-600">Acompanhe e gerencie suas colheitas por período</p>
      </div>

      {/* Colunas Kanban */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Hoje */}
        <Card className="border-red-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-red-700">
              <AlertCircle className="h-5 w-5" />
              <span>Hoje</span>
            </CardTitle>
            <CardDescription>
              {categories.today.length} plantios para colher hoje
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {categories.today.map((planting) => (
              <div key={planting.id} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm">{planting.vegetable_type_name}</h4>
                  {getStatusIcon(planting.status)}
                </div>
                <p className="text-xs text-gray-600 mb-2">
                  Quantidade: {planting.quantity} plantas
                </p>
                <Badge className={getDaysUntilHarvestColor(planting.days_until_harvest)}>
                  {getDaysUntilHarvestText(planting.days_until_harvest)}
                </Badge>
                <Button 
                  size="sm" 
                  className="w-full mt-2"
                  onClick={() => markAsHarvested(planting.id)}
                >
                  <Harvest className="h-3 w-3 mr-1" />
                  Marcar como Colhido
                </Button>
              </div>
            ))}
            {categories.today.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">
                Nenhuma colheita para hoje
              </p>
            )}
          </CardContent>
        </Card>

        {/* 3 dias */}
        <Card className="border-orange-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-orange-700">
              <Clock className="h-5 w-5" />
              <span>3 Dias</span>
            </CardTitle>
            <CardDescription>
              {categories.next3Days.length} plantios nos próximos 3 dias
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {categories.next3Days.map((planting) => (
              <div key={planting.id} className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm">{planting.vegetable_type_name}</h4>
                  {getStatusIcon(planting.status)}
                </div>
                <p className="text-xs text-gray-600 mb-2">
                  Quantidade: {planting.quantity} plantas
                </p>
                <Badge className={getDaysUntilHarvestColor(planting.days_until_harvest)}>
                  {getDaysUntilHarvestText(planting.days_until_harvest)}
                </Badge>
                <p className="text-xs text-gray-500 mt-1">
                  Data: {planting.date}
                </p>
              </div>
            ))}
            {categories.next3Days.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">
                Nenhuma colheita nos próximos 3 dias
              </p>
            )}
          </CardContent>
        </Card>

        {/* 10 dias */}
        <Card className="border-yellow-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-yellow-700">
              <Calendar className="h-5 w-5" />
              <span>10 Dias</span>
            </CardTitle>
            <CardDescription>
              {categories.next10Days.length} plantios nos próximos 10 dias
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {categories.next10Days.map((planting) => (
              <div key={planting.id} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm">{planting.vegetable_type_name}</h4>
                  {getStatusIcon(planting.status)}
                </div>
                <p className="text-xs text-gray-600 mb-2">
                  Quantidade: {planting.quantity} plantas
                </p>
                <Badge className={getDaysUntilHarvestColor(planting.days_until_harvest)}>
                  {getDaysUntilHarvestText(planting.days_until_harvest)}
                </Badge>
                <p className="text-xs text-gray-500 mt-1">
                  Data: {planting.date}
                </p>
              </div>
            ))}
            {categories.next10Days.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">
                Nenhuma colheita nos próximos 10 dias
              </p>
            )}
          </CardContent>
        </Card>

        {/* Em produção */}
        <Card className="border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-green-700">
              <Package className="h-5 w-5" />
              <span>Em Produção</span>
            </CardTitle>
            <CardDescription>
              {categories.inProduction.length} plantios em desenvolvimento
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {categories.inProduction.map((planting) => (
              <div key={planting.id} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm">{planting.vegetable_type_name}</h4>
                  {getStatusIcon(planting.status)}
                </div>
                <p className="text-xs text-gray-600 mb-2">
                  Quantidade: {planting.quantity} plantas
                </p>
                <Badge className={getDaysUntilHarvestColor(planting.days_until_harvest)}>
                  {getDaysUntilHarvestText(planting.days_until_harvest)}
                </Badge>
                <p className="text-xs text-gray-500 mt-1">
                  Data: {planting.date}
                </p>
              </div>
            ))}
            {categories.inProduction.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">
                Nenhum plantio em produção
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Resumo */}
      <Card>
        <CardHeader>
          <CardTitle>Resumo das Colheitas</CardTitle>
          <CardDescription>
            Visão geral das suas colheitas programadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {categories.today.length}
              </div>
              <p className="text-sm text-gray-600">Para hoje</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {categories.next3Days.length}
              </div>
              <p className="text-sm text-gray-600">Próximos 3 dias</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {categories.next10Days.length}
              </div>
              <p className="text-sm text-gray-600">Próximos 10 dias</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {categories.inProduction.length}
              </div>
              <p className="text-sm text-gray-600">Em produção</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Colheitas

