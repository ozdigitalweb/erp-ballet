import React, { useState } from 'react';
import { 
  FileText, Shield, Code, Database, CheckCircle2, AlertTriangle, 
  Layers, Users, Clock, Award, Terminal, Copy, Check, Printer,
  BookOpen, ChevronRight, Sparkles, Lock
} from 'lucide-react';
import { POSTGRESQL_DDL } from '../data/postgresSchema';

interface DocumentViewerProps {
  onNavigateToPrototype: () => void;
  onNavigateToLab: () => void;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({ onNavigateToPrototype, onNavigateToLab }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'dev' | 'popm' | 'sql'>('all');

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16 text-slate-800">
      {/* Header Documento Oficial */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 rounded-2xl shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <BookOpen className="w-72 h-72 text-indigo-300" />
        </div>
        
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-xs font-semibold rounded-full tracking-wider uppercase">
              Documento de Consultoria ERP
            </span>
            <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold rounded-full">
              Versão 1.0 - MVP Fundação Pedagógica
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 transition"
              title="Imprimir ou Salvar em PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir / PDF
            </button>
            <button
              onClick={onNavigateToPrototype}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-md transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Abrir Protótipo Interativo
            </button>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
          ERP Ballet Studio — Documento Orientador de Prototipação & Arquitetura
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Guia estruturante para <strong>Product Owner (PO)</strong>, <strong>Product Manager (PM)</strong> e <strong>Desenvolvedores</strong>.
          Contém a modelagem da hierarquia de 8 classes orientadas a objetos, regras de composição, schema de banco de dados PostgreSQL, regras de negócio e critérios de aceite para a construção do protótipo em React.
        </p>

        {/* Metadados do Projeto */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-400 block">Data de Edição:</span>
            <span className="font-semibold text-slate-200">19/12/2025</span>
          </div>
          <div>
            <span className="text-slate-400 block">Início da Codificação:</span>
            <span className="font-semibold text-slate-200">17/01/2026</span>
          </div>
          <div>
            <span className="text-slate-400 block">Prazo de Entrega MVP 1.0:</span>
            <span className="font-semibold text-emerald-400">30/06/2026</span>
          </div>
          <div>
            <span className="text-slate-400 block">Stack Tecnológica:</span>
            <span className="font-semibold text-indigo-300">React + JS/TS + PostgreSQL</span>
          </div>
        </div>
      </div>

      {/* Seletor de Foco de Leitura */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Foco de Leitura:</span>
          <div className="inline-flex bg-slate-100 p-1 rounded-lg text-xs font-medium">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1 rounded-md transition ${activeTab === 'all' ? 'bg-white shadow-sm text-slate-900 font-semibold' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Visão Completa
            </button>
            <button
              onClick={() => setActiveTab('dev')}
              className={`px-3 py-1 rounded-md transition ${activeTab === 'dev' ? 'bg-indigo-600 text-white font-semibold shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              🧑‍💻 Desenvolvedor Jr (Classes & OO)
            </button>
            <button
              onClick={() => setActiveTab('popm')}
              className={`px-3 py-1 rounded-md transition ${activeTab === 'popm' ? 'bg-indigo-600 text-white font-semibold shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              📋 PO & PM (Escopo & Regras)
            </button>
            <button
              onClick={() => setActiveTab('sql')}
              className={`px-3 py-1 rounded-md transition ${activeTab === 'sql' ? 'bg-indigo-600 text-white font-semibold shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              🗄️ PostgreSQL (DDL & Tabelas)
            </button>
          </div>
        </div>

        <button
          onClick={onNavigateToLab}
          className="text-xs font-medium text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
        >
          Ir para Laboratório de Classes
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* ========================================================================= */}
      {/* SEÇÃO 1: PARA O DESENVOLVEDOR JR - HIERARQUIA DE CLASSES E PROGRAMAÇÃO OO */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'dev') && (
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-50 text-indigo-700 rounded-xl">
                <Code className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Módulo Técnico Obrigatório</span>
                <h2 className="text-2xl font-bold text-slate-900">1. Hierarquia de Classes e Relacionamentos OO</h2>
              </div>
            </div>
            <span className="text-xs font-medium px-3 py-1 bg-amber-100 text-amber-800 rounded-full border border-amber-200">
              Solicitação Prioritária Dev Jr
            </span>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Caro desenvolvedor, o <strong>ERP Ballet Studio (MVP 1.0)</strong> é arquitetado estritamente sobre 
            <strong> 8 classes distribuídas em 3 níveis hierárquicos</strong>. Antes de programar qualquer componente React ou rota de API,
            é imperativo respeitar a <strong>Regra de Ouro da Instanciação</strong>: 
            <em> classes no nível superior SEMPRE dependem dos métodos GET dos níveis inferiores e NUNCA o contrário</em>.
          </p>

          {/* Diagrama Visual de Camadas */}
          <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-indigo-400 font-bold uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Estrutura Hierárquica das 8 Classes
              </span>
              <span className="text-slate-400">Fluxo Unidirecional de Dependência</span>
            </div>

            {/* Nível 0 */}
            <div className="p-4 bg-slate-800/80 rounded-lg border border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-emerald-400">NÍVEL 0 — FUNDAÇÃO (Classes Base / Independentes)</span>
                <span className="text-slate-400 text-[11px]">Não dependem de nenhuma outra classe</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-slate-200">
                <div className="bg-slate-900/90 p-2.5 rounded border border-emerald-500/30">
                  <span className="font-bold block text-emerald-300">Modelo</span>
                  <span className="text-[10px] text-slate-400">Regras & Perfis</span>
                </div>
                <div className="bg-slate-900/90 p-2.5 rounded border border-emerald-500/30">
                  <span className="font-bold block text-emerald-300">Agenda</span>
                  <span className="text-[10px] text-slate-400">Stub (TRUE no MVP 1.0)</span>
                </div>
                <div className="bg-slate-900/90 p-2.5 rounded border border-emerald-500/30">
                  <span className="font-bold block text-emerald-300">Plano_de_Aula</span>
                  <span className="text-[10px] text-slate-400">Stub (TRUE no MVP 1.0)</span>
                </div>
                <div className="bg-slate-900/90 p-2.5 rounded border border-emerald-500/30">
                  <span className="font-bold block text-emerald-300">Evento</span>
                  <span className="text-[10px] text-slate-400">Pessoas & Auditoria</span>
                </div>
              </div>
            </div>

            <div className="text-center text-indigo-400 font-bold text-sm">
              ↓ (Classes Dependentes Simples precisam validar GET dos Níveis Base)
            </div>

            {/* Nível 1 */}
            <div className="p-4 bg-slate-800/80 rounded-lg border border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-cyan-400">NÍVEL 1 — CONSTRUÇÃO (Classes Dependentes Simples)</span>
                <span className="text-slate-400 text-[11px]">Dependem de Modelo, Agenda e Plano_de_Aula</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center text-slate-200">
                <div className="bg-slate-900/90 p-2.5 rounded border border-cyan-500/30">
                  <span className="font-bold block text-cyan-300">Aula</span>
                  <span className="text-[10px] text-slate-400">Conceito genérico e parâmetros pedagógicos</span>
                </div>
                <div className="bg-slate-900/90 p-2.5 rounded border border-cyan-500/30">
                  <span className="font-bold block text-cyan-300">Espetaculo</span>
                  <span className="text-[10px] text-slate-400">Conceito genérico de apresentação</span>
                </div>
              </div>
            </div>

            <div className="text-center text-indigo-400 font-bold text-sm">
              ↓ (Classes Compostas executam CONCATENAÇÃO EM TEMPO REAL via GETs)
            </div>

            {/* Nível 2 */}
            <div className="p-4 bg-slate-800/80 rounded-lg border border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-purple-400">NÍVEL 2 — TOPO DA HIERARQUIA (Classes Compostas)</span>
                <span className="text-slate-400 text-[11px]">Composição em Tempo Real + SHA256 + Timeout 12h</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center text-slate-200">
                <div className="bg-slate-900/90 p-3 rounded border border-purple-500/30">
                  <span className="font-bold block text-purple-300 text-sm">Evento_Aula</span>
                  <span className="text-[11px] text-slate-400">Composição de Evento + Aula. Gera SHA256 e Timer 12h.</span>
                </div>
                <div className="bg-slate-900/90 p-3 rounded border border-purple-500/30">
                  <span className="font-bold block text-purple-300 text-sm">Evento_Espetaculo</span>
                  <span className="text-[11px] text-slate-400">Composição de Evento + Espetáculo. Gera SHA256 e Timer 12h.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Especificação Detalhada das 8 Classes */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Shield className="w-5 h-5 text-indigo-600" />
              Contratos de Métodos GET/SET e Regras de Validação OO
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Classe Modelo */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-indigo-900">Classe 1: Modelo (Nível 0)</span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold">Full MVP 1.0</span>
                </div>
                <p className="text-slate-600">Guarda a lista de planos de aula, lista de perfis e a flag booleana <code>modeloAtivo</code>.</p>
                <div className="bg-white p-2.5 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
                  <strong>GET:</strong> getListaPlanoDeAula(), getListaPerfil(), isModeloAtivo()<br/>
                  <strong>SET:</strong> setListaPlanoDeAula(lista), setListaPerfil(lista), setModeloAtivo(ativo, usuario)
                </div>
                <p className="text-amber-700 font-medium">⚠️ Regra: Apenas perfis 'DIRETOR', 'COORDENADOR' ou 'ADMINISTRATIVO' podem ativar/desativar o modelo.</p>
              </div>

              {/* Classe Evento */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-indigo-900">Classe 4: Evento (Nível 0)</span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold">Full MVP 1.0</span>
                </div>
                <p className="text-slate-600">Classe base dos eventos. Mantém pessoas, perfis, calcula total e possui log de auditoria append-only.</p>
                <div className="bg-white p-2.5 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
                  <strong>GET:</strong> getObjetosPessoa(), getObjetosPerfil(), getNumeroDePessoas(), getLogAuditoria()<br/>
                  <strong>SET:</strong> setObjetosPessoa(pessoas), calcularNumeroDePessoas(), registrarLogAuditoria(log)
                </div>
                <p className="text-emerald-700 font-medium">✓ Log de Auditoria é <em>append-only</em> (nunca deleta registros).</p>
              </div>

              {/* Classe Aula */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-indigo-900">Classe 5: Aula (Nível 1)</span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold">Dependência Simples</span>
                </div>
                <p className="text-slate-600">Representa a definição da aula. Requer Modelo ativo, validação de Agenda e validação de Plano de Aula.</p>
                <div className="bg-white p-2.5 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
                  <strong>GET:</strong> getParametrosModelo(), getPessoas(), getAgenda(), getPlanoDeAula()<br/>
                  <strong>SET:</strong> setParametrosModelo(params), setPessoas(pessoas)
                </div>
                <p className="text-blue-700 font-medium">✓ Carrega parâmetros definidos pelo Coordenador em Modelo.</p>
              </div>

              {/* Classe Evento_Aula */}
              <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-purple-900">Classe 7: Evento_Aula (Nível 2)</span>
                  <span className="px-2 py-0.5 bg-purple-200 text-purple-900 rounded font-semibold">Composta / Crítica</span>
                </div>
                <p className="text-slate-600">Composição em tempo real de Evento + Aula. Executa validação em cascata antes de instanciar.</p>
                <div className="bg-white p-2.5 rounded border border-purple-200 font-mono text-[11px] text-slate-700">
                  <strong>GET:</strong> getEventoPermiteAgendamento(), getSha256Unico(), getStatusFinalizacao()<br/>
                  <strong>SET/Ações:</strong> concluirEvento(), tratarTimeout(), atualizarDadosEGerarHash()
                </div>
                <p className="text-purple-800 font-bold">🔒 Gera SHA256 criptográfico a cada alteração e monitora timeout de 12h (43200s).</p>
              </div>
            </div>
          </div>

          {/* Regras Críticas de Implementação para o Dev Jr */}
          <div className="p-5 bg-amber-50/70 border border-amber-200 rounded-xl space-y-3">
            <h4 className="text-sm font-bold text-amber-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Regras Críticas de Implementação (Código Limpo & Segurança)
            </h4>
            <ul className="text-xs text-amber-900 space-y-1.5 list-disc pl-5">
              <li>
                <strong>Regra do Agendamento Vazio (numeroDePessoas == 0):</strong> Quando um evento é criado sem alunos/professores, o sistema <em>não bloqueia a criação</em> (permitindo agendar previamente), porém marca <code>evento_permite_agendamento = false</code> e dispara notificações em tempo real para o <code>PESSOA_PROFESSOR</code> e <code>PESSOA_COORDENADOR</code>.
              </li>
              <li>
                <strong>Sistema de Auditoria SHA-256:</strong> A cada modificação em <code>Evento_Aula</code> ou <code>Evento_Espetaculo</code>, um novo hash SHA-256 de 64 caracteres hexadecimais é calculado a partir dos IDs das pessoas + dados do evento + timestamp + tipo. Esse hash é persistido de forma imutável na tabela <code>auditoria_logs</code>.
              </li>
              <li>
                <strong>Ciclo de Timeout de 12 Horas (43200s):</strong> Ao ser instanciado, <code>Evento_Aula</code> inicia uma contagem regressiva. Se o professor concluir a chamada (<code>concluirEvento()</code>), o timer é cancelado com sucesso. Se estourarem 12h, o status muda para <code>timeout</code>, a coordenação é notificada e a aula fica em <code>pendente_revisao</code>.
              </li>
              <li>
                <strong>Stubs de Agenda e Plano_de_Aula:</strong> No MVP 1.0, <code>Agenda.validarAgenda()</code> e <code>Plano_de_Aula.validarPlanoDeAula()</code> retornam <code>true</code> para acelerar o lançamento da Fundação Pedagógica. No MVP 1.1/2.0 serão refinadas as validações de choque de horário e matriz curricular.
              </li>
            </ul>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SEÇÃO 2: PARA PO E PM - ESCOPO DO MVP 1.0, PERFIS E REGRAS DE NEGÓCIO */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'popm') && (
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Planejamento de Produto</span>
                <h2 className="text-2xl font-bold text-slate-900">2. Guia Estratégico para PO & PM: Prototipação do MVP 1.0</h2>
              </div>
            </div>
            <span className="text-xs font-medium px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full border border-indigo-200">
              Escopo Pedagógico
            </span>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            O objetivo primário do <strong>MVP 1.0 (Fundação Pedagógica)</strong> é entregar a espinha dorsal de gestão da escola de ballet:
            cadastro de pessoas e contatos, organização de turmas, planejamento de aulas e realização da chamada digital diária.
          </p>

          {/* Matriz dos 10 Perfis */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Shield className="w-4 h-4 text-indigo-600" />
              Matriz dos 10 Perfis do Sistema (Níveis 1 a 9)
            </h3>
            <p className="text-xs text-slate-500">
              <strong>Regra de Múltiplos Papéis (RN-002):</strong> Uma pessoa física (CPF único) pode acumular múltiplos perfis (ex: Cliente + Aluno, ou Coordenador + Professor).
            </p>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Perfil</th>
                    <th className="p-3">Nível</th>
                    <th className="p-3">Função Principal</th>
                    <th className="p-3">Limitações / Restrições</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">DIRETOR</td>
                    <td className="p-3"><span className="px-2 py-0.5 bg-red-100 text-red-800 font-bold rounded">9</span></td>
                    <td className="p-3">Acesso total a TODO o ERP (Estratégico, Pedagógico, Financeiro, Auditoria).</td>
                    <td className="p-3 text-emerald-600 font-medium">Nenhuma limitação.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">ADMINISTRATIVO</td>
                    <td className="p-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-800 font-bold rounded">8</span></td>
                    <td className="p-3">Gerente financeiro, faturamento, contratos e cadastros gerais de pessoas.</td>
                    <td className="p-3 text-amber-700">Acesso pedagógico apenas para visualização.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">COORDENADOR</td>
                    <td className="p-3"><span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 font-bold rounded">7</span></td>
                    <td className="p-3">Gerente pedagógico completo: cria e edita turmas, aprova planos de aula, escala professores.</td>
                    <td className="p-3 text-amber-700">Sem acesso de edição ao financeiro.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">PROFESSOR</td>
                    <td className="p-3"><span className="px-2 py-0.5 bg-blue-100 text-blue-800 font-bold rounded">5</span></td>
                    <td className="p-3">Leciona, cria planos de aula, realiza chamada digital (presença, uniforme, comportamento e relatos).</td>
                    <td className="p-3 text-red-600 font-medium">Acessa APENAS suas turmas atribuídas. Não edita turmas.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">ATENDIMENTO</td>
                    <td className="p-3"><span className="px-2 py-0.5 bg-slate-100 text-slate-800 font-bold rounded">3</span></td>
                    <td className="p-3">Recepção de balcão e telemarketing. Cria contatos rápidos e converte em pessoas.</td>
                    <td className="p-3 text-slate-500">Não altera valores de contratos nem dados pedagógicos.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">FUNCIONARIO</td>
                    <td className="p-3"><span className="px-2 py-0.5 bg-slate-100 text-slate-800 font-bold rounded">2</span></td>
                    <td className="p-3">Apoio operacional básico, tarefas delegadas e suporte na escola.</td>
                    <td className="p-3 text-slate-500">Sem acesso financeiro nem permissão de criar pessoas.</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">CLIENTE / RESPONSÁVEL / ALUNO / VISITANTE</td>
                    <td className="p-3"><span className="px-2 py-0.5 bg-slate-100 text-slate-800 font-bold rounded">1</span></td>
                    <td className="p-3">Contratante financeiro, responsável legal que busca o aluno, estudante ou convidado.</td>
                    <td className="p-3 text-slate-500">Sem acesso ao backoffice administrativo (apenas App do Aluno no MVP 3.0).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Especificação das 6 Telas do MVP 1.0 */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Especificação Funcional das Telas do MVP 1.0 (TELA 1 à TELA 6)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="font-bold text-indigo-900 text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  TELA 1: Listagem de Turmas
                </span>
                <p className="text-slate-600">Busca em tempo real (debounce 300ms), filtros combinados (Status, Nível, Professor, Período), contadores dinâmicos e cards com ocupação.</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="font-bold text-indigo-900 text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  TELA 2: Cadastro/Edição de Turma
                </span>
                <p className="text-slate-600">Validação de nome único, detecção inteligente de conflito de horários de sala e professor titular, adição de alunos e capacidade máxima.</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="font-bold text-indigo-900 text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  TELA 3: Detalhes da Turma
                </span>
                <p className="text-slate-600">Estatísticas em tempo real (% frequência, % uniformes, média de estrelas), próximas 3 aulas e lista filtrável de alunos com status de contrato.</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="font-bold text-indigo-900 text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  TELA 4: Listagem de Aulas
                </span>
                <p className="text-slate-600">Histórico completo e agenda de aulas da turma. Indicadores de status (Agendada, Concluída, Timeout) e atalho para chamada.</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="font-bold text-indigo-900 text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  TELA 5: Registro de Aula (Chamada)
                </span>
                <p className="text-slate-600">Presença (obrigatória), Uniforme (obrigatório com justificativa se incompleto), Comportamento (1-5★) e Relatos (Sucesso/Atenção/Agenda).</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="font-bold text-indigo-900 text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  TELA 6: Planos de Aula
                </span>
                <p className="text-slate-600">Biblioteca pedagógica institucional. Workflow de submissão por professores e aprovação por coordenadores com versionamento.</p>
              </div>
            </div>
          </div>

          {/* User Stories e Critérios de Aceite */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              Exemplo de Critério de Aceite em Formato Gherkin (US-AULA-001)
            </h4>
            <div className="bg-white p-3 rounded-lg border border-slate-200 font-mono text-[11px] text-slate-700 space-y-1">
              <p><strong>Cenário:</strong> Registro de chamada obrigatória na TELA 5</p>
              <p className="text-indigo-600 font-semibold">Dado que o professor abre a tela de registro da aula</p>
              <p className="text-indigo-600 font-semibold">Quando tenta salvar sem registrar a presença de todos os alunos</p>
              <p className="text-emerald-700 font-semibold">Então o sistema bloqueia o envio e destaca em vermelho os alunos pendentes</p>
              <p className="text-emerald-700 font-semibold">E exibe a mensagem: "⚠️ Presença obrigatória para todos os alunos"</p>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SEÇÃO 3: ESQUEMA DE BANCO DE DADOS POSTGRESQL */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'sql') && (
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-slate-100 text-slate-800 rounded-xl">
                <Database className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Persistência & Modelagem Relacional</span>
                <h2 className="text-2xl font-bold text-slate-900">3. Especificação do Banco de Dados PostgreSQL</h2>
              </div>
            </div>

            <button
              onClick={() => copyToClipboard(POSTGRESQL_DDL, 'sql')}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-lg transition shadow-sm"
            >
              {copiedSection === 'sql' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedSection === 'sql' ? 'DDL Copiado!' : 'Copiar DDL Completo'}
            </button>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            O banco de dados relacional foi modelado para suportar alto volume de consultas em tempo real com integridade referencial estrita,
            tabelas desacopladas (como a separação entre <code>contatos</code> e <code>pessoas</code>) e garantia jurídica através da tabela <code>auditoria_logs</code> protegida por triggers <em>append-only</em>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="font-bold text-indigo-900 block mb-1">1. Tabela CONTATOS</span>
              <p className="text-slate-600 mb-2">Para captura ágil no balcão/site sem travas de CPF. Permite campos nulos e duplicidades de lead.</p>
              <span className="text-[10px] text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">PK: id (Serial)</span>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="font-bold text-indigo-900 block mb-1">2. Tabela PESSOAS</span>
              <p className="text-slate-600 mb-2">Núcleo do sistema. Chave primária em CPF com validação e E-mail único. Vincula até 10 perfis.</p>
              <span className="text-[10px] text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">PK: cpf (VARCHAR 14)</span>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="font-bold text-indigo-900 block mb-1">3. AULAS & AUDITORIA</span>
              <p className="text-slate-600 mb-2">Eventos vinculados à turma com SHA-256 único, controle de 12h e log de auditoria protegido por trigger.</p>
              <span className="text-[10px] text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">Trigger: Append-Only</span>
            </div>
          </div>

          {/* Código SQL DDL Pré-formatado */}
          <div className="bg-slate-950 text-slate-200 rounded-xl p-4 font-mono text-[11px] overflow-x-auto max-h-96 border border-slate-800">
            <pre>{POSTGRESQL_DDL}</pre>
          </div>
        </section>
      )}

      {/* Roadmap e Próximos Passos */}
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-indigo-800/50 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <span className="px-3 py-1 bg-indigo-500/30 text-indigo-200 text-xs font-semibold rounded-full uppercase tracking-wider">
            Fase de Prototipação Liberada
          </span>
          <h3 className="text-2xl font-bold text-white">Pronto para Testar o Protótipo Interativo?</h3>
          <p className="text-slate-300 text-sm max-w-xl">
            Valide na prática todas as 6 telas pedagógicas, o motor de classes orientadas a objetos, a chamada digital com SHA-256 e o simulador de timeout de 12 horas.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <button
            onClick={onNavigateToLab}
            className="w-full sm:w-auto px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition"
          >
            Laboratório OO (Dev Jr)
          </button>
          <button
            onClick={onNavigateToPrototype}
            className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Explorar Protótipo Agora
          </button>
        </div>
      </div>
    </div>
  );
};
