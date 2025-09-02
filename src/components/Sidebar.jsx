import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Sprout, 
  Harvest, 
  HelpCircle, 
  Leaf,
  ShoppingCart,
  Users,
  BarChart3
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const Sidebar = () => {
  const location = useLocation()
  const { user } = useAuth()

  const menuItems = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      path: '/dashboard',
      roles: ['Produtor', 'Administrador']
    },
    {
      name: 'Plantio',
      icon: Sprout,
      path: '/plantio',
      roles: ['Produtor', 'Administrador']
    },
    {
      name: 'Colheitas',
      icon: Harvest,
      path: '/colheitas',
      roles: ['Produtor', 'Administrador']
    },
    {
      name: 'Catálogo',
      icon: ShoppingCart,
      path: '/catalogo',
      roles: ['Administrador']
    },
    {
      name: 'Vendas',
      icon: BarChart3,
      path: '/vendas',
      roles: ['Administrador']
    },
    {
      name: 'Equipe',
      icon: Users,
      path: '/equipe',
      roles: ['Administrador']
    },
    {
      name: 'Tickets',
      icon: HelpCircle,
      path: '/tickets',
      roles: ['Produtor', 'Administrador']
    }
  ]

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role)
  )

  return (
    <div className="w-64 bg-white shadow-lg h-screen flex flex-col">
      <div className="p-6 border-b">
        <div className="flex items-center space-x-2">
          <Leaf className="h-8 w-8 text-green-600" />
          <div>
            <h1 className="text-xl font-bold text-gray-900">AgroSaaS</h1>
            <p className="text-sm text-gray-500">{user?.role}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-green-100 text-green-700 border-r-2 border-green-600'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t">
        <div className="text-xs text-gray-500 text-center">
          <p>Usuário: {user?.username}</p>
          <p>Email: {user?.email}</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar

