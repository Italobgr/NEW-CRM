import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Componente Reutilizável de Botão (Dumb Component / Componente Burro).
 * 
 * Por que 'Dumb Component'?
 * Ele não sabe de onde vêm os dados e nem qual regra de negócio está rodando. Ele apenas:
 * 1. Recebe parâmetros via @Input (como tipo de botão, rótulo, se está desabilitado).
 * 2. Emite eventos via @Output quando algo acontece (ex: clique).
 * 
 * Standalone Component (Angular 14+):
 * - standalone: true -> Indica que este componente é independente e autogerenciado (sem NgModules).
 * - imports: [CommonModule] -> Importamos explicitamente as diretivas comuns do Angular (como NgClass, NgIf)
 *   que este componente usa internamente para funcionar.
 */
@Component({
  selector: 'app-custom-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type"
      [disabled]="disabled || loading"
      [ngClass]="['btn', 'btn-' + variant, size]"
      (click)="onClickButton($event)"
    >
      <!-- Mostra spinner se estiver carregando, senão exibe o conteúdo projetado -->
      <span *ngIf="loading" class="spinner"></span>
      <span *ngIf="!loading">
        <ng-content></ng-content>
      </span>
    </button>
  `,
  styles: [`
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: 'Outfit', 'Inter', system-ui, -apple-system, sans-serif;
      font-weight: 600;
      border: 1px solid transparent;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      outline: none;
      user-select: none;
      gap: 8px;
    }

    /* Tamanhos */
    .sm { padding: 6px 12px; font-size: 0.85rem; }
    .md { padding: 10px 20px; font-size: 0.95rem; }
    .lg { padding: 14px 28px; font-size: 1.05rem; }

    /* Variantes (Cores Modernas e Premium) */
    .btn-primary {
      background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.2);
    }
    .btn-primary:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(79, 70, 229, 0.3);
      filter: brightness(1.1);
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #e2e8f0;
      backdrop-filter: blur(8px);
    }
    .btn-secondary:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.15);
      color: #ffffff;
    }

    .btn-danger {
      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
    }
    .btn-danger:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(239, 68, 68, 0.3);
      filter: brightness(1.1);
    }

    /* Estado Desabilitado */
    .btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
      transform: none !important;
      box-shadow: none !important;
    }

    /* Animação Spinner de Loading */
    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      border-top-color: #ffffff;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class CustomButtonComponent {
  /**
   * Tipo nativo do botão HTML (submit, button, reset)
   */
  @Input() type: 'submit' | 'button' | 'reset' = 'button';

  /**
   * Estilo/Variante visual do botão
   */
  @Input() variant: 'primary' | 'secondary' | 'danger' = 'primary';

  /**
   * Tamanho do botão
   */
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  /**
   * Controla se o botão está desabilitado
   */
  @Input() disabled: boolean = false;

  /**
   * Exibe um spinner de carregamento e desabilita cliques
   */
  @Input() loading: boolean = false;

  /**
   * Evento disparado quando o usuário clica no botão.
   * O componente pai pode escutar isso no template usando: (btnClick)="suaFuncao()"
   */
  @Output() btnClick = new EventEmitter<MouseEvent>();

  onClickButton(event: MouseEvent): void {
    // Se não estiver carregando, emite o evento para o componente pai
    if (!this.loading) {
      this.btnClick.emit(event);
    }
  }
}

// TODO: Exercício de Implementação
// Adicione um novo @Input() chamado 'icon' (tipo string) para receber o nome de um ícone (ex: 'plus', 'trash').
// No template HTML do botão, renderize uma tag <span> ou <i> com esse ícone se ele for informado,
// adicionando suporte a ícones antes do texto do botão!
