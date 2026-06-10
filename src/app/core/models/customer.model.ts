/**
 * Interface que representa a estrutura de um Cliente (Customer) no nosso sistema de CRM.
 * 
 * Por que está na pasta 'core'?
 * Modelos de dados globais (entidades de domínio) que são consumidos por múltiplos módulos,
 * guards ou serviços de diferentes locais devem ficar centralizados no 'core'. Isso evita acoplamento
 * desnecessário entre features independentes.
 * 
 * Tipagem Estrita:
 * Usamos tipos explícitos para todas as propriedades, garantindo que o compilador do TypeScript
 * nos alerte de erros durante o desenvolvimento (ex: tentar atribuir texto a um campo numérico).
 */
export interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string;
  company: string;
  status: 'Novo' | 'Em Contato' | 'Proposta Enviada' | 'Ganho' | 'Perdido'; // Union types para limitar os estados possíveis do funil
  revenue: number; // Faturamento anual ou valor estimado da conta
  avatarUrl?: string; // Propriedade opcional indicada pelo símbolo '?'
  createdAt: Date;
}

// TODO: Exercício de Implementação
// Para praticar a tipagem estrita do TypeScript, adicione uma nova propriedade opcional chamada
// 'tags' que deve ser uma lista de strings (ex: string[]). Exemplo: ['VIP', 'Tecnologia'].
// Lembre-se de atualizar os dados fictícios (mock) no serviço depois para incluir essa nova informação!
