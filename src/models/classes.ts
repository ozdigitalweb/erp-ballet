/**
 * ERP BALLET STUDIO - ARQUITETURA DE CLASSES OO (MVP 1.0)
 * Implementação fiel das 8 Classes em 3 Níveis
 * Documentação Técnica - 19/12/2025
 */

import { Pessoa, ProfileType, PlanoDeAulaData, LogAuditoria, NotificacaoSistema } from '../types';

// Função utilitária para gerar Hash SHA-256 (usando Web Crypto API nativa do JS)
export async function gerarHashSHA256(conteudo: string): Promise<string> {
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(conteudo);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  } catch {
    // Fallback simples caso crypto não esteja disponível em ambientes isolados
    let hash = 0;
    for (let i = 0; i < conteudo.length; i++) {
      const char = conteudo.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash |= 0;
    }
    return Math.abs(hash).toString(16).padStart(64, '0');
  }
}

// ============================================================================
// NÍVEL 0 - CLASSES BASE (INDEPENDENTES)
// ============================================================================

/**
 * CLASSE 1: Modelo
 * Define como as coisas devem funcionar na escola (regras, perfis, planos válidos).
 * Apenas ADMIN, COORDENADOR e FINANCEIRO podem ativar/desativar.
 */
export class Modelo {
  private lista_plano_de_aula: PlanoDeAulaData[] = [];
  private lista_perfil: ProfileType[] = [];
  private modeloAtivo: boolean = true;

  constructor(planosIniciais: PlanoDeAulaData[] = [], perfisIniciais: ProfileType[] = []) {
    this.lista_plano_de_aula = planosIniciais;
    this.lista_perfil = perfisIniciais.length > 0 
      ? perfisIniciais 
      : ['DIRETOR', 'ADMINISTRATIVO', 'COORDENADOR', 'PROFESSOR', 'ATENDIMENTO', 'FUNCIONARIO', 'CLIENTE', 'RESPONSAVEL', 'ALUNO', 'VISITANTE'];
  }

  // --- MÉTODOS GET OBRIGATÓRIOS ---
  public getListaPlanoDeAula(): PlanoDeAulaData[] {
    return [...this.lista_plano_de_aula];
  }

  public getListaPerfil(): ProfileType[] {
    return [...this.lista_perfil];
  }

  public isModeloAtivo(): boolean {
    return this.modeloAtivo;
  }

  // --- MÉTODOS SET OBRIGATÓRIOS ---
  public setListaPlanoDeAula(lista: PlanoDeAulaData[]): void {
    if (!lista || lista.length === 0) {
      throw new Error("Validação: Lista de Planos de Aula não pode ser vazia (mínimo 1 elemento).");
    }
    this.lista_plano_de_aula = lista;
  }

  public setListaPerfil(lista: ProfileType[]): void {
    if (!lista || lista.length === 0) {
      throw new Error("Validação: Lista de Perfis não pode ser vazia.");
    }
    this.lista_perfil = lista;
  }

  public setModeloAtivo(ativo: boolean, usuarioPerfil: ProfileType): boolean {
    const perfisPermitidos: ProfileType[] = ['DIRETOR', 'COORDENADOR', 'ADMINISTRATIVO'];
    if (!perfisPermitidos.includes(usuarioPerfil)) {
      throw new Error(`Acesso Negado: Apenas os perfis ${perfisPermitidos.join(', ')} podem ativar/desativar o Modelo.`);
    }
    this.modeloAtivo = ativo;
    return this.modeloAtivo;
  }
}

/**
 * CLASSE 2: Agenda
 * Controla datas e horários. No MVP 1.0 é um STUB que retorna TRUE.
 */
export class Agenda {
  public validarAgenda(): boolean {
    // STUB MVP 1.0: Sempre retorna true
    return true;
  }
}

/**
 * CLASSE 3: Plano_de_Aula
 * Conteúdo pedagógico. No MVP 1.0 validação é STUB (retorna TRUE).
 */
export class Plano_de_Aula {
  public validarPlanoDeAula(): boolean {
    // STUB MVP 1.0: Sempre retorna true
    return true;
  }
}

/**
 * CLASSE 4: Evento
 * Classe base fundamental para eventos da escola.
 * Guarda pessoas, perfis, calcula total e mantém log_auditoria append-only (SHA256).
 */
export class Evento {
  protected objetos_pessoa: Pessoa[] = [];
  protected objetos_perfil: ProfileType[] = [];
  protected numeroDePessoas: number = 0;
  protected log_auditoria: LogAuditoria[] = [];

  constructor(pessoas: Pessoa[] = [], perfis: ProfileType[] = []) {
    this.setObjetosPessoa(pessoas);
    this.setObjetosPerfil(perfis);
    this.calcularNumeroDePessoas();
  }

  // --- MÉTODOS GET OBRIGATÓRIOS ---
  public getObjetosPessoa(): Pessoa[] {
    return [...this.objetos_pessoa];
  }

  public getObjetosPerfil(): ProfileType[] {
    return [...this.objetos_perfil];
  }

  public getNumeroDePessoas(): number {
    return this.numeroDePessoas;
  }

  public getLogAuditoria(): LogAuditoria[] {
    return [...this.log_auditoria];
  }

  // --- MÉTODOS SET OBRIGATÓRIOS ---
  public setObjetosPessoa(pessoas: Pessoa[]): void {
    this.objetos_pessoa = pessoas || [];
    this.calcularNumeroDePessoas();
  }

  public setObjetosPerfil(perfis: ProfileType[]): void {
    this.objetos_perfil = perfis || [];
  }

  public calcularNumeroDePessoas(): number {
    this.numeroDePessoas = this.objetos_pessoa.length;
    return this.numeroDePessoas;
  }

  public registrarLogAuditoria(logEntry: LogAuditoria): void {
    if (!logEntry.sha256 || logEntry.sha256.length !== 64) {
      console.warn("Aviso: Hash SHA256 não tem 64 caracteres hexadecimais.");
    }
    // Append-only: Não é permitido remover do log
    this.log_auditoria.push(logEntry);
  }
}

// ============================================================================
// NÍVEL 1 - CLASSES DEPENDENTES SIMPLES
// ============================================================================

/**
 * CLASSE 5: Aula
 * Representa o conceito abstrato de uma aula com parâmetros vindos de Modelo, Agenda e Plano.
 */
export class Aula {
  private parametros_modelo: { listaPlanos: PlanoDeAulaData[]; listaPerfis: ProfileType[] } | null = null;
  private pessoas: Pessoa[] = [];
  private agendaRef: Agenda;
  private planoDeAulaRef: Plano_de_Aula;
  private atributos_perfil_especificos: Record<string, any> = {};

  constructor(modelo: Modelo, agenda: Agenda, planoDeAula: Plano_de_Aula, pessoas: Pessoa[] = []) {
    // VALIDAÇÕES OBRIGATÓRIAS ANTES DE INSTANCIAR
    if (!modelo.isModeloAtivo()) {
      throw new Error("Erro de Dependência: Não é possível instanciar Aula com Modelo inativo.");
    }
    if (!agenda.validarAgenda()) {
      throw new Error("Erro de Dependência: Agenda rejeitou a validação.");
    }
    if (!planoDeAula.validarPlanoDeAula()) {
      throw new Error("Erro de Dependência: Plano de Aula não validado.");
    }

    this.agendaRef = agenda;
    this.planoDeAulaRef = planoDeAula;
    this.pessoas = pessoas;
    this.parametros_modelo = {
      listaPlanos: modelo.getListaPlanoDeAula(),
      listaPerfis: modelo.getListaPerfil(),
    };
  }

  // --- MÉTODOS GET OBRIGATÓRIOS ---
  public getParametrosModelo(): { listaPlanos: PlanoDeAulaData[]; listaPerfis: ProfileType[] } | null {
    return this.parametros_modelo;
  }

  public getPessoas(): Pessoa[] {
    return [...this.pessoas];
  }

  public getAgenda(): Agenda {
    return this.agendaRef;
  }

  public getPlanoDeAula(): Plano_de_Aula {
    return this.planoDeAulaRef;
  }

  public getAtributosPerfilEspecificos(): Record<string, any> {
    return this.atributos_perfil_especificos;
  }

  // --- MÉTODOS SET OBRIGATÓRIOS ---
  public setParametrosModelo(params: { listaPlanos: PlanoDeAulaData[]; listaPerfis: ProfileType[] }): void {
    this.parametros_modelo = params;
  }

  public setPessoas(pessoas: Pessoa[]): void {
    this.pessoas = pessoas;
  }

  public setAgenda(agenda: Agenda): void {
    if (!agenda.validarAgenda()) {
      throw new Error("Agenda inválida");
    }
    this.agendaRef = agenda;
  }

  public setPlanoDeAula(plano: Plano_de_Aula): void {
    if (!plano.validarPlanoDeAula()) {
      throw new Error("Plano de aula inválido");
    }
    this.planoDeAulaRef = plano;
  }
}

/**
 * CLASSE 6: Espetaculo
 * Representa o conceito de um espetáculo teatral/coreográfico.
 */
export class Espetaculo {
  private parametros_modelo: any = null;
  private pessoas: Pessoa[] = [];
  private agendaRef: Agenda;
  private planoDeAulaRef: Plano_de_Aula;
  private atributos_especificos: { figurinos?: string[]; ingressos_liberados?: boolean } = {};

  constructor(modelo: Modelo, agenda: Agenda, planoDeAula: Plano_de_Aula, pessoas: Pessoa[] = []) {
    if (!modelo.isModeloAtivo()) {
      throw new Error("Erro de Dependência: Modelo inativo para Espetáculo.");
    }
    if (!agenda.validarAgenda() || !planoDeAula.validarPlanoDeAula()) {
      throw new Error("Erro de Dependência: Falha na validação de Agenda ou Plano.");
    }
    this.agendaRef = agenda;
    this.planoDeAulaRef = planoDeAula;
    this.pessoas = pessoas;
    this.parametros_modelo = {
      listaPlanos: modelo.getListaPlanoDeAula(),
      listaPerfis: modelo.getListaPerfil(),
    };
  }

  public getParametrosModelo(): any {
    return this.parametros_modelo;
  }
  public getPessoas(): Pessoa[] {
    return [...this.pessoas];
  }
  public getAgenda(): Agenda {
    return this.agendaRef;
  }
  public getPlanoDeAula(): Plano_de_Aula {
    return this.planoDeAulaRef;
  }
  public getAtributosEspecificos(): any {
    return this.atributos_especificos;
  }
}

// ============================================================================
// NÍVEL 2 - CLASSES COMPOSTAS (TOPO DA HIERARQUIA)
// ============================================================================

/**
 * CLASSE 7: Evento_Aula
 * Composição em tempo real de Evento + Aula.
 * Valida métodos GET de ambas as classes pai antes de instanciar.
 * Implementa SHA256 criptográfico, timer de 12 horas (43200s) e tratamento de timeout.
 */
export class Evento_Aula {
  public readonly id: string;
  private eventoPai: Evento;
  private aulaPai: Aula;

  // Atributos Próprios
  private numeroDePessoas: number = 0;
  private evento_permite_agendamento: boolean = true;
  private sha256_unico: string = '';
  private data_hora_programacao: string;
  private status_finalizacao: 'pendente' | 'concluido' | 'timeout' = 'pendente';
  private timeout_segundos: number = 43200; // 12 Horas
  private timerRef: any = null;
  public pendente_revisao: boolean = false;
  public notificacoesGeradas: NotificacaoSistema[] = [];

  private constructor(
    id: string,
    evento: Evento,
    aula: Aula,
    dataHora: string,
    sha256: string,
    permiteAgendamento: boolean,
    onTimeoutCallback?: () => void
  ) {
    this.id = id;
    this.eventoPai = evento;
    this.aulaPai = aula;
    this.data_hora_programacao = dataHora;
    this.sha256_unico = sha256;
    this.evento_permite_agendamento = permiteAgendamento;
    this.numeroDePessoas = evento.getNumeroDePessoas();

    // Iniciar contagem regressiva de 12 horas
    this.iniciarTimeout(onTimeoutCallback);
  }

  /**
   * FACTORY ESTÁTICA COM FLUXOGRAMA DE VALIDAÇÃO CRÍTICA (Seção 8 do Documento)
   */
  public static async tentarInstanciarEventoAula(
    id: string,
    evento: Evento,
    aula: Aula,
    dataHora: string,
    usuarioLogado: string = 'SISTEMA',
    onTimeoutCallback?: () => void
  ): Promise<{ sucesso: boolean; instancia?: Evento_Aula; erro?: string; notificacoes?: NotificacaoSistema[] }> {
    const notificacoes: NotificacaoSistema[] = [];

    try {
      // PASSO 1: Validar que instâncias existem
      if (!evento || !aula) {
        throw new Error("Falha Crítica: Objeto Evento ou Aula não instanciado.");
      }

      // PASSO 2: Testar GET de Evento
      const numPessoas = evento.getNumeroDePessoas();
      if (numPessoas === null || numPessoas === undefined) {
        throw new Error("Falha ao executar Evento.getNumeroDePessoas().");
      }

      // PASSO 3: Testar GET de Aula
      const parametros = aula.getParametrosModelo();
      if (!parametros) {
        throw new Error("Falha ao executar Aula.getParametrosModelo().");
      }

      // PASSO 4: Validar Agendamento (Regra Crítica: Se numeroDePessoas == 0)
      const permiteAgendar = numPessoas > 0;
      if (numPessoas === 0) {
        const msgAviso = "Nenhuma pessoa selecionada para o Evento, impossível agendar.";
        notificacoes.push({
          id: `NOTIF-${Date.now()}-1`,
          timestamp: new Date().toISOString(),
          destinatario: "PESSOA_PROFESSOR",
          tipo: "alerta",
          mensagem: `[Alerta de Agendamento] ${msgAviso} Aula ID: ${id}`,
          lida: false,
        });
        notificacoes.push({
          id: `NOTIF-${Date.now()}-2`,
          timestamp: new Date().toISOString(),
          destinatario: "PESSOA_COORDENADOR",
          tipo: "alerta",
          mensagem: `[Cópia Coordenação] ${msgAviso} Aula ID: ${id}`,
          lida: false,
        });
      }

      // PASSO 5: Gerar SHA256 Único
      const pessoasIds = evento.getObjetosPessoa().map(p => p.id).join(',');
      const dataHash = `${pessoasIds}|Evento_Aula_${id}|${dataHora}|${Date.now()}`;
      const sha256 = await gerarHashSHA256(dataHash);

      // PASSO 6: Criar instância
      const instancia = new Evento_Aula(id, evento, aula, dataHora, sha256, permiteAgendar, onTimeoutCallback);
      instancia.notificacoesGeradas = notificacoes;

      // Registrar auditoria em Evento (Append-Only)
      evento.registrarLogAuditoria({
        id: `LOG-${Date.now()}`,
        sha256,
        timestamp: new Date().toISOString(),
        tipo_alteracao: 'CRIACAO_EVENTO_AULA',
        usuario: usuarioLogado,
        evento_tipo: 'Evento_Aula',
        detalhes: `Instanciação de Evento_Aula ${id} com ${numPessoas} pessoas. Permite agendamento: ${permiteAgendar}`,
      });

      return { sucesso: true, instancia, notificacoes };
    } catch (err: any) {
      console.error("Falha ao instanciar Evento_Aula:", err.message);
      return { sucesso: false, erro: err.message };
    }
  }

  // --- MÉTODOS GET ---
  public getEventoPermiteAgendamento(): boolean {
    return this.evento_permite_agendamento;
  }

  public getSha256Unico(): string {
    return this.sha256_unico;
  }

  public getDataHoraProgramacao(): string {
    return this.data_hora_programacao;
  }

  public getStatusFinalizacao(): 'pendente' | 'concluido' | 'timeout' {
    return this.status_finalizacao;
  }

  public getTimeoutSegundos(): number {
    return this.timeout_segundos;
  }

  public getEventoPai(): Evento {
    return this.eventoPai;
  }

  public getAulaPai(): Aula {
    return this.aulaPai;
  }

  // --- MÉTODOS DE CICLO DE VIDA E AUDITORIA ---
  public async atualizarDadosEGerarHash(usuario: string, tipoAlteracao: string, detalhes: string): Promise<string> {
    const pessoasIds = this.eventoPai.getObjetosPessoa().map(p => p.id).join(',');
    const dataHash = `${pessoasIds}|Evento_Aula_${this.id}|${this.status_finalizacao}|${Date.now()}`;
    this.sha256_unico = await gerarHashSHA256(dataHash);

    // Replicar no Log de Auditoria
    this.eventoPai.registrarLogAuditoria({
      id: `LOG-${Date.now()}`,
      sha256: this.sha256_unico,
      timestamp: new Date().toISOString(),
      tipo_alteracao: tipoAlteracao,
      usuario,
      evento_tipo: 'Evento_Aula',
      detalhes,
    });

    return this.sha256_unico;
  }

  public async concluirEvento(professorNome: string): Promise<boolean> {
    if (this.timerRef) {
      clearTimeout(this.timerRef);
      this.timerRef = null;
    }
    this.status_finalizacao = 'concluido';
    await this.atualizarDadosEGerarHash(
      `PROFESSOR_${professorNome}`,
      'CONCLUSAO_AULA',
      `Aula ${this.id} concluída com sucesso pelo professor ${professorNome}`
    );
    return true;
  }

  public async tratarTimeout(onTimeoutTriggered?: () => void): Promise<void> {
    this.status_finalizacao = 'timeout';
    this.pendente_revisao = true;

    await this.atualizarDadosEGerarHash(
      'SISTEMA_TIMEOUT',
      'TIMEOUT_12H',
      `Evento ${this.id} encerrou por timeout de 12 horas sem registro de finalização.`
    );

    // Notificar COORDENAÇÃO
    this.notificacoesGeradas.push({
      id: `NOTIF-${Date.now()}-TIMEOUT`,
      timestamp: new Date().toISOString(),
      destinatario: "PESSOA_COORDENADOR",
      tipo: "erro",
      mensagem: `[Crítico] Evento ${this.id} encerrou por timeout de 12 horas sem registro de finalização. Evento pendente de revisão.`,
      lida: false,
    });

    if (onTimeoutTriggered) {
      onTimeoutTriggered();
    }
  }

  private iniciarTimeout(onTimeoutTriggered?: () => void): void {
    // 43200 segundos = 12 horas. No simulador/browser podemos disparar timeout manual ou acelerado
    this.timerRef = setTimeout(() => {
      this.tratarTimeout(onTimeoutTriggered);
    }, this.timeout_segundos * 1000);
  }

  public simularTimeoutImediato(onTimeoutTriggered?: () => void): void {
    if (this.timerRef) {
      clearTimeout(this.timerRef);
    }
    this.tratarTimeout(onTimeoutTriggered);
  }
}

/**
 * CLASSE 8: Evento_Espetaculo
 * Composição de Evento + Espetáculo.
 */
export class Evento_Espetaculo {
  public readonly id: string;
  private eventoPai: Evento;
  private espetaculoPai: Espetaculo;
  private sha256_unico: string = '';
  private status_finalizacao: 'pendente' | 'concluido' | 'timeout' = 'pendente';

  constructor(id: string, evento: Evento, espetaculo: Espetaculo) {
    if (!evento || !espetaculo) {
      throw new Error("Evento ou Espetáculo inválido.");
    }
    this.id = id;
    this.eventoPai = evento;
    this.espetaculoPai = espetaculo;
  }

  public getSha256(): string {
    return this.sha256_unico;
  }
}
