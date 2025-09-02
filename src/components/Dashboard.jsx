import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Sprout, 
  Harvest, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  Calendar,
  Package
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalPlantings: 0,
    readyToHarvest: 0,
    monthlyRevenue: 0,
    availableProducts: 0
  })

  const [recentActivities] = useState([
    { id: 1, action: 'Plantio de Alface Lisa', date: '2025-08-30', type: 'planting' },
    { id: 2, action: 'Colheita de Rúcula', date: '2025-08-29', type: 'harvest' },
    { id: 3, action: 'Venda de Cenoura', date: '2025-08-28', type: 'sale' }
  ])

  const [upcomingHarvests] = useState([
    { id: 1, vegetable: 'Alface Americana', bed: 'Canteiro A1', date: '2025-09-02', daysLeft: 1 },
    { id: 2, vegetable: 'Cebolinha', bed: 'Canteiro B2', date: '2025-09-05', daysLeft: 4 },
    { id: 3, vegetable: 'Rúcula', bed: 'Canteiro C1', date: '2025-09-08', daysLeft: 7 }
  ])

  useEffect(() => {
    // Simular carregamento de dados
    setStats({
      totalPlantings: 24,
      readyToHarvest: 6,
      monthlyRevenue: 2450.00,
      availableProducts: 12
    })
  }, [])

  const StatCard = ({ title, value, icon: Icon, description, color = "text-blue-600" }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Visão geral da sua produção agrícola</p>
      </div>

      {/* Cards de estatísticas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Plantios Ativos"
          value={stats.totalPlantings}
          icon={Sprout}
          description="Total de plantios em andamento"
          color="text-green-600"
        />
        <StatCard
          title="Prontos para Colheita"
          value={stats.readyToHarvest}
          icon={Harvest}
          description="Plantios prontos para colher"
          color="text-orange-600"
        />
        {user?.role === 'Administrador' && (
          <>
            <StatCard
              title="Receita Mensal"
              value={`R$ ${stats.monthlyRevenue.toFixed(2)}`}
              icon={DollarSign}
              description="Receita do mês atual"
              color="text-green-600"
            />
            <StatCard
              title="Produtos Disponíveis"
              value={stats.availableProducts}
              icon={Package}
              description="Produtos em estoque"
              color="text-blue-600"
            />
          </>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Próximas colheitas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Próximas Colheitas</span>
            </CardTitle>
            <CardDescription>
              Plantios que estarão prontos nos próximos dias
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingHarvests.map((harvest) => (
                <div key={harvest.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{harvest.vegetable}</p>
                    <p className="text-sm text-gray-600">{harvest.bed}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {harvest.daysLeft === 1 ? 'Amanhã' : `${harvest.daysLeft} dias`}
                    </p>
                    <p className="text-xs text-gray-500">{harvest.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Atividades recentes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Atividades Recentes</span>
            </CardTitle>
            <CardDescription>
              Últimas ações realizadas no sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'planting' ? 'bg-green-500' :
                    activity.type === 'harvest' ? 'bg-orange-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alertas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-orange-600">
            <AlertTriangle className="h-5 w-5" />
            <span>Alertas e Lembretes</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
              <span className="text-sm">6 plantios estão prontos para colheita</span>
            </div>
            <div className="flex items-center space-x-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="text-sm">Lembrete: Regar canteiro B2 hoje</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard

