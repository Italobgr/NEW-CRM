import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { LoggerService } from '../../../../core/services/logger.service';
import { CustomButtonComponent } from '../../../../shared/components/custom-button/custom-button.component';
import { Customer } from '../../../../core/models/customer.model';

/**
 * Componente de Listagem de Clientes (Feature Component).
 * 
 * Este componente demonstra:
 * 1. Uso de Standalone Components (importa explicitamente CustomButtonComponent, CommonModule, FormsModule).
 * 2. Injeção de dependência moderna via função `inject()`.
 * 3. Utilização do ciclo de vida `OnInit` para carregar dados assíncronos.
 * 4. Combinação de Signals locais para filtros e reatividade de interface impecável.
 */
@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CustomButtonComponent
  ],
  templateUrl: './cliente-list.component.html',
  styleUrls: ['./cliente-list.component.css']
})
export class ClienteListComponent implements OnInit {
  // Injeção de dependências
  public clienteService = inject(ClienteService);
  private logger = inject(LoggerService);

  // --- SIGNALS LOCAIS DO COMPONENTE ---
  // Sinal para controlar o texto pesquisado na barra de buscas
  public filtroPesquisa = signal<string>('');
  
  // Sinal para controlar o status ativo no filtro de abas (ex: 'Todos', 'Ganho', etc.)
  public statusSelecionado = signal<string>('Todos');

  // Sinal para controlar se o formulário de cadastro rápido de cliente está aberto
  public exibirFormularioRapido = signal<boolean>(false);

  // Modelos de dados para o formulário rápido de adição
  public novoNome = '';
  public novoEmail = '';
  public novoEmpresa = '';
  public novoFaturamento = 0;
  public novoStatus: Customer['status'] = 'Novo';

  // --- REATIVIDADE DERIVADA COM COMPUTED ---
  // Este computed monitora o sinal de clientes do serviço, o sinal do filtro de busca local
  // e o sinal do status selecionado. Se qualquer um deles mudar, a lista se recalcula.
  public clientesFiltrados = computed(() => {
    const texto = this.filtroPesquisa().toLowerCase().trim();
    const status = this.statusSelecionado();
    const todosClientes = this.clienteService.clientes();

    return todosClientes.filter(cliente => {
      // Regra 1: Filtro por busca de texto (Nome, Empresa ou Email)
      const bateTexto = 
        cliente.name.toLowerCase().includes(texto) ||
        cliente.company.toLowerCase().includes(texto) ||
        cliente.email.toLowerCase().includes(texto);

      // Regra 2: Filtro por status selecionado
      const bateStatus = status === 'Todos' || cliente.status === status;

      return bateTexto && bateStatus;
    });
  });

  // Conta a quantidade de clientes retornada pós-filtragem
  public totalClientesFiltrados = computed(() => this.clientesFiltrados().length);

  ngOnInit(): void {
    this.logger.log('ClienteListComponent carregado. Buscando dados...');
    // Dispara a carga de clientes da API simulada
    this.clienteService.carregarClientes();
  }

  /**
   * Atualiza o sinal de pesquisa do input de texto
   */
  public aoDigitarPesquisa(valor: string): void {
    this.filtroPesquisa.set(valor);
  }

  /**
   * Modifica a aba de filtro de status
   */
  public filtrarPorStatus(status: string): void {
    this.statusSelecionado.set(status);
    this.logger.log(`Filtro de status alterado para: ${status}`);
  }

  /**
   * Submete o formulário rápido de criação de cliente
   */
  public salvarNovoCliente(event: Event): void {
    event.preventDefault();

    if (!this.novoNome || !this.novoEmail) {
      this.logger.warn('Tentativa de cadastro com campos em branco.');
      alert('Por favor, preencha pelo menos Nome e E-mail!');
      return;
    }

    // Adiciona o cliente localmente através do serviço
    this.clienteService.adicionarClienteLocal({
      name: this.novoNome,
      email: this.novoEmail,
      company: this.novoEmpresa || 'Sem Empresa',
      revenue: this.novoFaturamento,
      status: this.novoStatus,
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(this.novoNome)}&background=6366f1&color=fff`,
    });

    // Reseta campos do formulário
    this.novoNome = '';
    this.novoEmail = '';
    this.novoEmpresa = '';
    this.novoFaturamento = 0;
    this.novoStatus = 'Novo';

    // Fecha o formulário rápido
    this.exibirFormularioRapido.set(false);
  }

  /**
   * Alterna a exibição do formulário rápido
   */
  public toggleFormulario(): void {
    this.exibirFormularioRapido.update(estado => !estado);
  }

  /**
   * Exclui um cliente da lista local
   */
  public excluirCliente(id: number): void {
    if (confirm('Tem certeza que deseja remover este cliente?')) {
      this.clienteService.removerClienteLocal(id);
    }
  }

  /**
   * Helper para formatar a cor do badge de status
   */
  public obterClasseStatus(status: Customer['status']): string {
    switch (status) {
      case 'Novo': return 'badge-novo';
      case 'Em Contato': return 'badge-contato';
      case 'Proposta Enviada': return 'badge-proposta';
      case 'Ganho': return 'badge-ganho';
      case 'Perdido': return 'badge-perdido';
      default: return 'badge-default';
    }
  }
}

// TODO: Exercício de Implementação
// Atualmente, as abas de status estão estáticas no HTML.
// Crie um sinal de array com os status possíveis (ex: ['Todos', 'Novo', 'Em Contato', 'Proposta Enviada', 'Ganho', 'Perdido'])
// no componente e renderize as abas usando um loop (*ngFor ou a nova sintaxe de fluxo de controle `@for` do Angular 17+).
// Isso deixa seu código DRY (Don't Repeat Yourself)!
