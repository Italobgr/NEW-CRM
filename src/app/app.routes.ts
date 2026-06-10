import { Routes } from '@angular/router';

/**
 * Configuração de Rotas do CRM Lite.
 * 
 * Lazy Loading (Carga Preguiçosa):
 * Em vez de importar o componente diretamente no topo do arquivo, usamos `loadComponent` com
 * o import dinâmico do ES6. Isso faz com que o arquivo JavaScript da feature de Clientes
 * seja baixado no navegador APENAS quando o usuário visitar a rota correspondente, otimizando o
 * tempo de carregamento inicial da aplicação.
 */
export const routes: Routes = [
  {
    path: 'clientes',
    loadComponent: () => import('./features/clientes/components/cliente-list/cliente-list.component')
      .then(m => m.ClienteListComponent),
    title: 'CRM Lite - Clientes' // Define o título na aba do navegador
  },
  {
    path: '',
    redirectTo: 'clientes',
    pathMatch: 'full' // Garante que apenas a rota totalmente vazia seja redirecionada
  },
  {
    path: '**',
    redirectTo: 'clientes' // Redirecionamento padrão para rotas inexistentes (fallback)
  }
];
