import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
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
  MessageCircle, 
  Clock,
  CheckCircle,
  AlertTriangle,
  Filter
} from 'lucide-react'

const Tickets = () => {
  const [tickets, setTickets] = useState([])
  const [showTicketDialog, setShowTicketDialog] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [loading, setLoading] = useState(true)

  const [ticketForm, setTicketForm] = useState({
    subject: '',
    description: '',
    priority: 'Média'
  })

  useEffect(() => {
    loadTickets()
  }, [])

  const loadTickets = async () => {
    try {
      // Simulando dados de tickets
      setTickets([
        {
          id: 1,
          subject: 'Problema com irrigação do canteiro A1',
          description: 'O sistema de irrigação não está funcionando corretamente...',
          status: 'Aberto',
          priority: 'Alta',
          created_at: '2025-08-30T10:00:00',
          updated_at: '2025-08-30T10:00:00'
        },
        {
          id: 2,
          subject: 'Dúvida sobre plantio de cenoura',
          description: 'Qual é a melhor época para plantar cenoura na minha região?',
          status: 'Em progresso',
          priority: 'Média',
          created_at: '2025-08-29T14:30:00',
          updated_at: '2025-08-31T09:15:00'
        },
        {
          id: 3,
          subject: 'Relatório de vendas não carrega',
          description: 'Quando tento acessar o relatório de vendas, a página fica em branco.',
          status: 'Fechado',
          priority: 'Baixa',
          created_at: '2025-08-28T16:45:00',
          updated_at: '2025-08-29T11:20:00'
        }
      ])
    } catch (error) {
      console.error('Erro ao carregar tickets:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTicket = async (e) => {
    e.preventDefault()
    try {
      // Simular criação de ticket
      const newTicket = {
        id: tickets.length + 1,
        ...ticketForm,
        status: 'Aberto',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
      
      setTickets([newTicket, ...tickets])
      setTicketForm({ subject: '', description: '', priority: 'Média' })
      setShowTicketDialog(false)
    } catch (error) {
      console.error('Erro ao criar ticket:', error)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Aberto': return 'bg-red-100 text-red-800'
      case 'Em progresso': return 'bg-yellow-100 text-yellow-800'
      case 'Fechado': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Alta': return 'bg-red-100 text-red-800'
      case 'Média': return 'bg-yellow-100 text-yellow-800'
      case 'Baixa': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Aberto':
        return <MessageCircle className="h-4 w-4 text-red-600" />
      case 'Em progresso':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'Fechado':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      default:
        return <MessageCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredTickets = tickets.filter(ticket => {
    const statusMatch = selectedStatus === 'all' || ticket.status === selectedStatus
    const priorityMatch = selectedPriority === 'all' || ticket.priority === selectedPriority
    return statusMatch && priorityMatch
  })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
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
          <h1 className="text-3xl font-bold text-gray-900">Tickets de Suporte</h1>
          <p className="text-gray-600">Gerencie suas solicitações de suporte</p>
        </div>
        <Dialog open={showTicketDialog} onOpenChange={setShowTicketDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Novo Ticket
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Criar Novo Ticket</DialogTitle>
              <DialogDescription>
                Descreva seu problema ou dúvida para nossa equipe de suporte
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateTicket} className="space-y-4">
              <div>
                <Label htmlFor="ticket-subject">Assunto</Label>
                <Input
                  id="ticket-subject"
                  value={ticketForm.subject}
                  onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                  placeholder="Descreva brevemente o problema"
                  required
                />
              </div>
              <div>
                <Label htmlFor="ticket-description">Descrição</Label>
                <Textarea
                  id="ticket-description"
                  value={ticketForm.description}
                  onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                  placeholder="Descreva detalhadamente o problema ou dúvida"
                  rows={4}
                  required
                />
              </div>
              <div>
                <Label htmlFor="ticket-priority">Prioridade</Label>
                <select
                  id="ticket-priority"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={ticketForm.priority}
                  onChange={(e) => setTicketForm({ ...ticketForm, priority: e.target.value })}
                >
                  <option value="Baixa">Baixa</option>
                  <option value="Média">Média</option>
                  <option value="Alta">Alta</option>
                </select>
              </div>
              <Button type="submit" className="w-full">Criar Ticket</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filtros</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <div>
              <Label htmlFor="status-filter">Status</Label>
              <select
                id="status-filter"
                className="w-full p-2 border border-gray-300 rounded-md"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">Todos</option>
                <option value="Aberto">Aberto</option>
                <option value="Em progresso">Em progresso</option>
                <option value="Fechado">Fechado</option>
              </select>
            </div>
            <div>
              <Label htmlFor="priority-filter">Prioridade</Label>
              <select
                id="priority-filter"
                className="w-full p-2 border border-gray-300 rounded-md"
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
              >
                <option value="all">Todas</option>
                <option value="Alta">Alta</option>
                <option value="Média">Média</option>
                <option value="Baixa">Baixa</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de tickets */}
      <div className="space-y-4">
        {filteredTickets.map((ticket) => (
          <Card key={ticket.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="flex items-center space-x-2">
                    {getStatusIcon(ticket.status)}
                    <span className="text-lg">#{ticket.id} - {ticket.subject}</span>
                  </CardTitle>
                  <CardDescription className="mt-2">
                    {ticket.description.length > 100 
                      ? `${ticket.description.substring(0, 100)}...` 
                      : ticket.description
                    }
                  </CardDescription>
                </div>
                <div className="flex flex-col space-y-2 ml-4">
                  <Badge className={getStatusColor(ticket.status)}>
                    {ticket.status}
                  </Badge>
                  <Badge className={getPriorityColor(ticket.priority)}>
                    {ticket.priority}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div>
                  <p>Criado em: {formatDate(ticket.created_at)}</p>
                  <p>Atualizado em: {formatDate(ticket.updated_at)}</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    Ver Detalhes
                  </Button>
                  {ticket.status !== 'Fechado' && (
                    <Button variant="outline" size="sm">
                      Adicionar Comentário
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTickets.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum ticket encontrado
            </h3>
            <p className="text-gray-600 mb-4">
              {tickets.length === 0 
                ? 'Você ainda não criou nenhum ticket de suporte'
                : 'Nenhum ticket corresponde aos filtros selecionados'
              }
            </p>
            {tickets.length === 0 && (
              <Button onClick={() => setShowTicketDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeiro Ticket
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Estatísticas */}
      <Card>
        <CardHeader>
          <CardTitle>Estatísticas dos Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {tickets.filter(t => t.status === 'Aberto').length}
              </div>
              <p className="text-sm text-gray-600">Abertos</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {tickets.filter(t => t.status === 'Em progresso').length}
              </div>
              <p className="text-sm text-gray-600">Em progresso</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {tickets.filter(t => t.status === 'Fechado').length}
              </div>
              <p className="text-sm text-gray-600">Fechados</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Tickets

