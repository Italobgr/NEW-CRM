import { Injectable } from '@angular/core';

/**
 * Serviço global singleton responsável por gerenciar logs da aplicação.
 * 
 * Decorador @Injectable:
 * Define que esta classe pode ser injetada como dependência em outros componentes ou serviços.
 * 
 * providedIn: 'root':
 * Configura o Angular para registrar este serviço no Container de Injeção de Dependência Raiz (Root Provider).
 * Isso significa que:
 * 1. Apenas UMA instância deste serviço existirá durante todo o ciclo de vida da aplicação (Singleton).
 * 2. O Angular fará Tree-Shaking: se o serviço nunca for injetado, ele não será incluído no bundle final de produção,
 *    economizando tamanho de download para o usuário.
 * 
 * Paralelo com C#:
 * Registrar com `{ providedIn: 'root' }` é equivalente a `builder.Services.AddSingleton<LoggerService>()` no ASP.NET Core.
 */
@Injectable({
  providedIn: 'root'
})
export class LoggerService {

  constructor() {
    // Esse construtor só rodará uma única vez quando o serviço for instanciado pela primeira vez.
    console.log('[LoggerService] Inicializado pela primeira vez no root injector.');
  }

  /**
   * Registra uma mensagem informativa simples no console com data/hora.
   */
  log(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`%c[INFO] [${timestamp}] ${message}`, 'color: #0d6efd; font-weight: bold;');
  }

  /**
   * Registra um log de aviso/warning.
   */
  warn(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    console.warn(`[WARN] [${timestamp}] ${message}`);
  }

  /**
   * Registra um log de erro.
   */
  error(message: string, errorObj?: any): void {
    const timestamp = new Date().toLocaleTimeString();
    console.error(`[ERROR] [${timestamp}] ${message}`, errorObj);
  }
}

// TODO: Exercício de Implementação
// Crie um método chamado 'logAction(actionName: string, payload: any)' que exiba no console de forma formatada
// uma ação do usuário (ex: 'CLICK_SEARCH') e os dados associados a essa ação.
// Experimente usar `console.groupCollapsed` e `console.groupEnd` para agrupar as informações do log de forma organizada!
