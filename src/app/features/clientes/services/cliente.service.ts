import { Injectable, signal, computed, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { Customer } from '../../../core/models/customer.model';
import { LoggerService } from '../../../core/services/logger.service';

/**
 * Serviço específico da Feature de Clientes.
 * 
 * Injeção de Dependência Moderna:
 * Em vez de declarar no construtor, podemos usar a função `inject(LoggerService)` do Angular,
 * tornando o código mais limpo e facilitando herança ou inicializações complexas.
 * 
 * Reatividade: RxJS vs Signals:
 * - RxJS (Observable): Ideal para operações assíncronas de rede (como chamadas HTTP).
 *   Representa um fluxo de eventos ao longo do tempo. É cancelável e possui operadores avançados (LINQ-like).
 * - Signals (Reatividade Granular): Ideal para manter e expor estados síncronos consumidos pelo template.
 *   Não precisa de "subscribe" para atualizar a tela, é livre de vazamento de memória e roda
 *   atualizações de renderização cirúrgicas (apenas onde o valor mudou).
 */
@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  // Injeção de dependência via função inject() do Angular (Prática Moderna)
  private logger = inject(LoggerService);

  // Dados fictícios (Mock) que simulam o banco de dados do CRM.
  private mockClientes: Customer[] = [
    {
      id: 1,
      name: 'Ana Silva',
      email: 'ana.silva@techsolutions.com.br',
      phone: '(11) 98765-4321',
      company: 'Tech Solutions',
      status: 'Ganho',
      revenue: 150000,
      avatarUrl: 'https://ui-avatars.com/api/?name=Ana+Silva&background=6366f1&color=fff',
      createdAt: new Date('2026-01-15')
    },
    {
      id: 2,
      name: 'Carlos Oliveira',
      email: 'carlos.oliveira@industriasmetal.com',
      phone: '(21) 99888-7766',
      company: 'Indústrias Metal',
      status: 'Em Contato',
      revenue: 85000,
      avatarUrl: 'https://ui-avatars.com/api/?name=Carlos+Oliveira&background=f59e0b&color=fff',
      createdAt: new Date('2026-02-20')
    },
    {
      id: 3,
      name: 'Juliana Costa',
      email: 'j.costa@vendasglobal.com',
      phone: '(31) 97777-6655',
      company: 'Vendas Global Ltd',
      status: 'Proposta Enviada',
      revenue: 230000,
      avatarUrl: 'https://ui-avatars.com/api/?name=Juliana+Costa&background=10b981&color=fff',
      createdAt: new Date('2026-03-05')
    },
    {
      id: 4,
      name: 'Roberto Souza',
      email: 'roberto@financasforte.com.br',
      phone: '(11) 96666-5544',
      company: 'Finanças Forte S/A',
      status: 'Novo',
      revenue: 45000,
      avatarUrl: 'https://ui-avatars.com/api/?name=Roberto+Souza&background=ef4444&color=fff',
      createdAt: new Date('2026-04-12')
    },
    {
      id: 5,
      name: 'Fernanda Lima',
      email: 'fernanda@inovaagencia.com',
      phone: '(47) 95555-4433',
      company: 'Inova Agência',
      status: 'Perdido',
      revenue: 12000,
      avatarUrl: 'https://ui-avatars.com/api/?name=Fernanda+Lima&background=6b7280&color=fff',
      createdAt: new Date('2026-05-01')
    },
    {
      id: 6,
      name: 'Lucas Martins',
      email: 'lucas.m@softwarehouse.io',
      phone: '(51) 94444-3322',
      company: 'Software House SA',
      status: 'Proposta Enviada',
      revenue: 310000,
      avatarUrl: 'https://ui-avatars.com/api/?name=Lucas+Martins&background=8b5cf6&color=fff',
      createdAt: new Date('2026-05-18')
    }
  ];

  // --- GERENCIAMENTO DE ESTADO COM SIGNALS ---
  // Writable Signal: Um sinal que podemos alterar o valor manualmente.
  private _clientesSignal = signal<Customer[]>([]);
  private _loadingSignal = signal<boolean>(false);

  // Read-only Signals expostos para o Componente ler.
  // Isso protege o estado interno do serviço contra alterações diretas no componente.
  public clientes = this._clientesSignal.asReadonly();
  public loading = this._loadingSignal.asReadonly();

  // Computed Signal: Um sinal derivado que calcula automaticamente faturamento total.
  // Ele é reavaliado apenas quando `clientes` sofrer alteração.
  public faturamentoTotal = computed(() => {
    return this.clientes().reduce((acc, client) => {
      // Apenas soma se o cliente for do status "Ganho" ou "Proposta Enviada"
      if (client.status === 'Ganho' || client.status === 'Proposta Enviada') {
        return acc + client.revenue;
      }
      return acc;
    }, 0);
  });

  constructor() {
    this.logger.log('ClienteService instanciado.');
  }

  /**
   * FLUXO ASSÍNCRONO COM RXJS (Simulando uma requisição HTTP)
   * 
   * Retorna um Observable contendo a lista de clientes com um delay de 800ms para
   * simular a latência da rede real.
   */
  public obterClientesAPI(): Observable<Customer[]> {
    this.logger.log('Buscando clientes via API simulada (RxJS)...');
    this._loadingSignal.set(true);

    return of(this.mockClientes).pipe(
      delay(800), // Simula latência
      tap((dados) => {
        this.logger.log(`API respondeu com ${dados.length} clientes.`);
        this._loadingSignal.set(false);
      })
    );
  }

  /**
   * FLUXO HÍBRIDO (RxJS + Signals)
   * 
   * Método que consome o Observable do RxJS e atualiza o Signal local da aplicação.
   */
  public carregarClientes(): void {
    this.obterClientesAPI().subscribe({
      next: (dados) => {
        // Atualiza o valor do sinal com o novo estado
        this._clientesSignal.set(dados);
      },
      error: (err) => {
        this.logger.error('Erro ao buscar clientes da API:', err);
        this._loadingSignal.set(false);
      }
    });
  }

  /**
   * Método para simular a criação síncrona de um novo cliente local.
   */
  public adicionarClienteLocal(novoCliente: Omit<Customer, 'id' | 'createdAt'>): void {
    const clienteCompleto: Customer = {
      ...novoCliente,
      id: Date.now(), // gera ID numérico único e temporário
      createdAt: new Date()
    };

    // Atualiza o estado de forma imutável (melhor prática em reatividade)
    // `update` recebe o valor atual do sinal e retorna o novo valor modificado
    this._clientesSignal.update(clientesAtuais => [clienteCompleto, ...clientesAtuais]);
    this.logger.log(`Cliente adicionado com sucesso: ${clienteCompleto.name}`);
  }

  /**
   * Método para remover um cliente.
   */
  public removerClienteLocal(id: number): void {
    this._clientesSignal.update(clientesAtuais => 
      clientesAtuais.filter(c => c.id !== id)
    );
    this.logger.log(`Cliente ID ${id} removido.`);
  }
}

// TODO: Exercício de Implementação
// Adicione um método no serviço chamado `atualizarStatusCliente(id: number, novoStatus: Customer['status'])`.
// Esse método deve atualizar o status de um cliente específico no `_clientesSignal`.
// Dica: Use `this._clientesSignal.update(clientes => clientes.map(...))` para atualizar o cliente desejado de forma imutável!
