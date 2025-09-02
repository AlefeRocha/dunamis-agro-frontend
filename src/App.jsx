import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  Leaf, 
  AlertCircle, 
  LayoutDashboard, 
  Sprout, 
  Calendar, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginData, setLoginData] = useState({ cpf: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch("http://localhost:3003/api/auth/login", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData)
      })

      if (response.ok) {
        const data = await response.json()
        localStorage.setItem('token', data.access_token)
        setUser(data.user)
        setIsLoggedIn(true)
      } else {
        const errorData = await response.json()
        setError(errorData.error || 'Erro no login')
      }
    } catch (error) {
      setError('Erro de conexão com o servidor')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    setUser(null)
    setLoginData({ cpf: '', password: '' })
    setActiveTab('dashboard')
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'plantios', label: 'Plantios', icon: Sprout },
    { id: 'colheitas', label: 'Colheitas', icon: Calendar },
    { id: 'vendas', label: 'Vendas', icon: ShoppingCart },
    ...(user?.role === 'Administrador' ? [
      { id: 'usuarios', label: 'Usuários', icon: Users },
      { id: 'relatorios', label: 'Relatórios', icon: BarChart3 }
    ] : []),
    { id: 'configuracoes', label: 'Configurações', icon: Settings }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
              <p className="text-gray-600">Visão geral da sua propriedade agrícola</p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Plantios Ativos</CardTitle>
                  <Sprout className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">24</div>
                  <p className="text-xs text-gray-600">Total de plantios em andamento</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Prontos para Colheita</CardTitle>
                  <Calendar className="h-4 w-4 text-orange-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">6</div>
                  <p className="text-xs text-gray-600">Plantios prontos para colher</p>
                </CardContent>
              </Card>
              
              {user?.role === 'Administrador' && (
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Receita Mensal</CardTitle>
                    <BarChart3 className="h-4 w-4 text-blue-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">R$ 2.450</div>
                    <p className="text-xs text-gray-600">Receita do mês atual</p>
                  </CardContent>
                </Card>
              )}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Próximas Colheitas</CardTitle>
                <CardDescription>
                  Plantios que estarão prontos nos próximos dias
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">Alface Americana</p>
                        <p className="text-sm text-gray-600">Canteiro A1</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-orange-600 border-orange-200">
                        Amanhã
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">02/09/2025</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">Cebolinha</p>
                        <p className="text-sm text-gray-600">Canteiro B2</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-blue-600 border-blue-200">
                        4 dias
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">05/09/2025</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case 'plantios':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Gestão de Plantios</h2>
              <p className="text-gray-600">Controle seus plantios e canteiros</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <Sprout className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Em desenvolvimento</h3>
                  <p className="text-gray-600">Esta funcionalidade estará disponível em breve.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case 'colheitas':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Gestão de Colheitas</h2>
              <p className="text-gray-600">Acompanhe suas colheitas e produção</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Em desenvolvimento</h3>
                  <p className="text-gray-600">Esta funcionalidade estará disponível em breve.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case 'vendas':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Gestão de Vendas</h2>
              <p className="text-gray-600">Controle suas vendas e clientes</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Em desenvolvimento</h3>
                  <p className="text-gray-600">Esta funcionalidade estará disponível em breve.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case 'usuarios':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Gestão de Usuários</h2>
              <p className="text-gray-600">Gerencie usuários e permissões</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Em desenvolvimento</h3>
                  <p className="text-gray-600">Esta funcionalidade estará disponível em breve.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case 'relatorios':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Relatórios</h2>
              <p className="text-gray-600">Análises e métricas da propriedade</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Em desenvolvimento</h3>
                  <p className="text-gray-600">Esta funcionalidade estará disponível em breve.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case 'configuracoes':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Configurações</h2>
              <p className="text-gray-600">Personalize sua experiência</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Em desenvolvimento</h3>
                  <p className="text-gray-600">Esta funcionalidade estará disponível em breve.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      default:
        return null
    }
  }

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg transition-all duration-300 flex flex-col`}>
          {/* Logo */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <Leaf className="h-8 w-8 text-green-600" />
              </div>
              {sidebarOpen && (
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Dunamis Agro</h1>
                  <p className="text-xs text-gray-500">Gestão Agrícola</p>
                </div>
              )}
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 font-medium text-sm">
                  {user?.name ? user.name.charAt(0).toUpperCase() : user?.cpf?.charAt(0)}
                </span>
              </div>
              {sidebarOpen && (
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {user?.name || user?.cpf}
                  </p>
                  <p className="text-xs text-gray-500">{user?.role}</p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </button>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-700 transition-colors"
            >
              <LogOut className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium">Sair</span>}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white shadow-sm border-b px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="text-green-600 border-green-200">
                  Online
                </Badge>
              </div>
            </div>
          </header>
          
          {/* Page Content */}
          <main className="flex-1 p-6 overflow-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Leaf className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Dunamis Agro</h1>
          <p className="text-gray-600 mt-2">Gestão Agrícola Inteligente</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Bem-vindo</CardTitle>
            <CardDescription>
              Entre na sua conta para acessar o sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cpf">CPF</Label>
                <Input
                  id="cpf"
                  type="text"
                  placeholder="Digite seu CPF (apenas números)"
                  value={loginData.cpf}
                  onChange={(e) => setLoginData({ ...loginData, cpf: e.target.value.replace(/\D/g, '') })}
                  maxLength={11}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Digite sua senha"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  required
                />
              </div>
              
              {error && (
                <div className="flex items-center space-x-2 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4" />
                  <span>{error}</span>
                </div>
              )}
              
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>
            
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800 font-medium">Usuários de teste:</p>
              <p className="text-sm text-blue-600">Produtor: 12878449635</p>
              <p className="text-sm text-blue-600">Administrador: 36445287515</p>
              <p className="text-sm text-blue-600">Senha: @@qW25T25</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App

