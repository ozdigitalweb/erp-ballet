import React, { useState } from 'react';
import { 
  Users, BookOpen, Plus, Search, CheckCircle2, AlertTriangle, 
  Calendar, Clock, Check, X, Star, ArrowRight, UserPlus, FileText,
  RotateCcw, Sparkles
} from 'lucide-react';
import { Turma, AulaEvento, Contato, Pessoa, PlanoDeAulaData } from '../types';
import { INITIAL_TURMAS, INITIAL_AULAS, INITIAL_CONTATOS, INITIAL_PESSOAS, INITIAL_PLANOS_DE_AULA } from '../data/mockData';
import { gerarHashSHA256 } from '../models/classes';

export const PrototypeApp: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<'TELA_1' | 'TELA_2' | 'TELA_3' | 'TELA_4' | 'TELA_5' | 'TELA_6' | 'CONTATOS'>('TELA_1');
  const [currentUserRole, setCurrentUserRole] = useState<'COORDENADOR' | 'PROFESSOR' | 'DIRETOR'>('COORDENADOR');
  
  // Estado Dinâmico
  const [turmas, setTurmas] = useState<Turma[]>(INITIAL_TURMAS);
  const [aulas, setAulas] = useState<AulaEvento[]>(INITIAL_AULAS);
  const [contatos, setContatos] = useState<Contato[]>(INITIAL_CONTATOS);
  const [pessoas, setPessoas] = useState<Pessoa[]>(INITIAL_PESSOAS);
  const [planos, setPlanos] = useState<PlanoDeAulaData[]>(INITIAL_PLANOS_DE_AULA);

  // Turma / Aula Selecionada
  const [selectedTurmaId, setSelectedTurmaId] = useState<number>(1);
  const [selectedAulaId, setSelectedAulaId] = useState<number>(1001);

  // Filtros TELA 1
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('Todos');
  const [nivelFilter, setNivelFilter] = useState<string>('Todos');

  // Formulário Nova Turma (TELA 2)
  const [formTurmaNome, setFormTurmaNome] = useState<string>('');
  const [formTurmaNivel, setFormTurmaNivel] = useState<'Iniciante' | 'Intermediário' | 'Avançado' | 'Infantil' | 'Adulto'>('Iniciante');
  const [formTurmaPeriodo, setFormTurmaPeriodo] = useState<'Manhã' | 'Tarde' | 'Noite'>('Manhã');
  const [formTurmaCapacidade, setFormTurmaCapacidade] = useState<number>(20);
  const [formSala, setFormSala] = useState<string>('Sala 1');
  const [formHorarioInicio, setFormHorarioInicio] = useState<string>('09:00');
  const [formHorarioFim, setFormHorarioFim] = useState<string>('10:00');
  const [formConflictWarning, setFormConflictWarning] = useState<string | null>(null);

  // Chamada Digital (TELA 5)
  const selectedAula = aulas.find(a => a.id === selectedAulaId) || aulas[0];
  const [aulaRegistros, setAulaRegistros] = useState(selectedAula?.registros || []);
  const [aulaClassificacao, setAulaClassificacao] = useState<'sucesso' | 'atencao' | 'agenda'>('sucesso');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Contato Rápido
  const [novoContatoNome, setNovoContatoNome] = useState<string>('');
  const [novoContatoTelefone, setNovoContatoTelefone] = useState<string>('');
  const [novoContatoEmail, setNovoContatoEmail] = useState<string>('');
  const [novoContatoOrigem, setNovoContatoOrigem] = useState<'balcao' | 'telefone' | 'whatsapp' | 'site'>('balcao');

  const selectedTurma = turmas.find(t => t.id === selectedTurmaId) || turmas[0];

  // Verificar Conflito ao Salvar Turma (TELA 2)
  const handleSaveTurma = () => {
    if (!formTurmaNome.trim()) {
      alert("Por favor, preencha o nome da turma.");
      return;
    }

    // Verificar choque de sala
    const conflito = turmas.find(t => 
      t.horarios.some(h => h.sala === formSala && h.hora_inicio === formHorarioInicio)
    );

    if (conflito && !formConflictWarning) {
      setFormConflictWarning(`⚠️ ALERTA: A ${formSala} já está ocupada pela turma "${conflito.nome}" às ${formHorarioInicio}. Deseja confirmar mesmo assim?`);
      return;
    }

    const novaTurma: Turma = {
      id: Date.now(),
      nome: formTurmaNome,
      nivel: formTurmaNivel,
      periodo: formTurmaPeriodo,
      capacidade_maxima: formTurmaCapacidade,
      status: 'ativa',
      data_inicio: new Date().toISOString().split('T')[0],
      horarios: [{ id: `h-${Date.now()}`, dias: ['Seg', 'Qua'], hora_inicio: formHorarioInicio, hora_fim: formHorarioFim, sala: formSala }],
      professores: [{ pessoa_id: 3, nome: 'Maria Santos', cpf: '333.456.789-00', email: 'maria@ballet.com', telefone: '11988887777', tipo: 'titular' }],
      alunos: [],
      observacoes: 'Turma criada via protótipo interativo.'
    };

    setTurmas([novaTurma, ...turmas]);
    setSelectedTurmaId(novaTurma.id);
    setFormConflictWarning(null);
    setActiveScreen('TELA_3');
  };

  // Salvar Chamada Digital (TELA 5) com SHA256
  const handleConcluirChamada = async () => {
    const todosRegistrados = aulaRegistros.every(r => r.presenca !== undefined);
    if (!todosRegistrados) {
      alert("⚠️ Presença obrigatória para todos os alunos.");
      return;
    }

    const hash = await gerarHashSHA256(`AULA_${selectedAula.id}|CONCLUSAO|${Date.now()}`);

    setAulas(prev => prev.map(a => {
      if (a.id === selectedAula.id) {
        return {
          ...a,
          status_finalizacao: 'concluido',
          sha256_unico: hash,
          classificacao_aula: aulaClassificacao,
          data_conclusao: new Date().toISOString(),
          registros: aulaRegistros,
        };
      }
      return a;
    }));

    setSuccessMessage(`✅ Aula registrada e concluída com sucesso! Hash SHA-256 gerado.`);
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  // Cadastrar Contato Rápido
  const handleSalvarContato = () => {
    if (!novoContatoNome && !novoContatoTelefone && !novoContatoEmail) {
      alert("Preencha ao menos um campo (Nome, Telefone ou E-mail).");
      return;
    }

    const novo: Contato = {
      id: Date.now(),
      nome: novoContatoNome || 'Sem Nome',
      telefone: novoContatoTelefone,
      email: novoContatoEmail,
      origem: novoContatoOrigem,
      status: 'novo',
      data_criacao: new Date().toISOString(),
      atendente_nome: 'Operador Logado',
    };

    setContatos([novo, ...contatos]);
    setNovoContatoNome('');
    setNovoContatoTelefone('');
    setNovoContatoEmail('');
    setSuccessMessage("✅ Contato rápido registrado com sucesso (sem travas restritivas)!");
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  // Converter Contato em Pessoa
  const handleConverterEmPessoa = (contato: Contato) => {
    const novaPessoa: Pessoa = {
      id: Date.now(),
      cpf: contato.cpf || `${Math.floor(100 + Math.random() * 900)}.${Math.floor(100 + Math.random() * 900)}.${Math.floor(100 + Math.random() * 900)}-00`,
      nome: contato.nome,
      email: contato.email || `${contato.nome.toLowerCase().replace(/\s+/g, '')}@exemplo.com`,
      telefone: contato.telefone,
      status: 'ativo',
      data_criacao: new Date().toISOString(),
      perfis: ['CLIENTE'],
    };

    setPessoas([novaPessoa, ...pessoas]);
    setContatos(contatos.map(c => c.id === contato.id ? { ...c, status: 'convertido', pessoa_cpf: novaPessoa.cpf } : c));
    setSuccessMessage(`✅ Contato convertido em PESSOA com CPF ${novaPessoa.cpf}!`);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-800">
      {/* Barra Superior do Protótipo */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white text-sm">
            🩰
          </div>
          <div>
            <h2 className="text-base font-bold">ERP Ballet Studio — Protótipo Interativo MVP 1.0</h2>
            <p className="text-[11px] text-slate-300">Simulação fiel das Telas de Gestão Pedagógica, Turmas e Aulas</p>
          </div>
        </div>

        {/* Seletor de Perfil Simulado */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Perfil Ativo:</span>
          <select
            value={currentUserRole}
            onChange={(e: any) => setCurrentUserRole(e.target.value)}
            className="p-1.5 bg-slate-800 border border-slate-700 rounded-lg text-indigo-300 font-semibold text-xs"
          >
            <option value="COORDENADOR">João (Coordenador - Nível 7)</option>
            <option value="PROFESSOR">Maria Santos (Professora - Nível 5)</option>
            <option value="DIRETOR">Helena Wolf (Diretora - Nível 9)</option>
          </select>
        </div>
      </div>

      {/* Navegador de Telas do MVP */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveScreen('TELA_1')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeScreen === 'TELA_1' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          TELA 1: Listagem Turmas
        </button>
        {currentUserRole !== 'PROFESSOR' && (
          <button
            onClick={() => setActiveScreen('TELA_2')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeScreen === 'TELA_2' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            + TELA 2: Nova Turma
          </button>
        )}
        <button
          onClick={() => setActiveScreen('TELA_3')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeScreen === 'TELA_3' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          TELA 3: Detalhes Turma
        </button>
        <button
          onClick={() => setActiveScreen('TELA_4')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeScreen === 'TELA_4' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          TELA 4: Agenda de Aulas
        </button>
        <button
          onClick={() => setActiveScreen('TELA_5')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeScreen === 'TELA_5' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          TELA 5: Chamada Digital
        </button>
        <button
          onClick={() => setActiveScreen('TELA_6')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeScreen === 'TELA_6' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          TELA 6: Planos de Aula
        </button>
        <button
          onClick={() => setActiveScreen('CONTATOS')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeScreen === 'CONTATOS' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'}`}
        >
          📞 Contatos Rápidos & Leads
        </button>
      </div>

      {successMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TELA 1: LISTAGEM DE TURMAS */}
      {/* ===================================================================== */}
      {activeScreen === 'TELA_1' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-[240px]">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Buscar por turma, professor ou sala..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <select
                value={nivelFilter}
                onChange={(e) => setNivelFilter(e.target.value)}
                className="p-1.5 text-xs rounded-xl border border-slate-200 bg-white"
              >
                <option value="Todos">Todos os Níveis</option>
                <option value="Infantil">Infantil</option>
                <option value="Intermediário">Intermediário</option>
                <option value="Avançado">Avançado</option>
              </select>
            </div>

            {currentUserRole !== 'PROFESSOR' && (
              <button
                onClick={() => setActiveScreen('TELA_2')}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
              >
                <Plus className="w-4 h-4" />
                Nova Turma
              </button>
            )}
          </div>

          {/* Cards de Turmas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {turmas
              .filter(t => nivelFilter === 'Todos' || t.nivel === nivelFilter)
              .filter(t => t.nome.toLowerCase().includes(searchTerm.toLowerCase()) || t.professores.some(p => p.nome.toLowerCase().includes(searchTerm.toLowerCase())))
              .map(t => (
                <div key={t.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-indigo-300 transition space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900 truncate">{t.nome}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {t.status}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <p>👥 <strong>Prof:</strong> {t.professores.map(p => p.nome).join(', ')}</p>
                    <p>📊 <strong>Ocupação:</strong> {t.alunos.length}/{t.capacidade_maxima} alunos</p>
                    <p>📅 <strong>Horário:</strong> {t.horarios.map(h => `${h.dias.join('/')} ${h.hora_inicio}-${h.hora_fim} (${h.sala})`).join(' | ')}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                    <button
                      onClick={() => { setSelectedTurmaId(t.id); setActiveScreen('TELA_3'); }}
                      className="text-indigo-600 font-bold hover:underline"
                    >
                      Ver Detalhes →
                    </button>
                    <button
                      onClick={() => { setSelectedTurmaId(t.id); setActiveScreen('TELA_4'); }}
                      className="text-slate-600 font-semibold hover:text-slate-900"
                    >
                      Aulas
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TELA 2: CADASTRO / EDIÇÃO DE TURMA */}
      {/* ===================================================================== */}
      {activeScreen === 'TELA_2' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Cadastro de Nova Turma (TELA 2)</h3>
            <button onClick={() => setActiveScreen('TELA_1')} className="text-xs text-slate-500 hover:text-slate-800">
              Cancelar
            </button>
          </div>

          {formConflictWarning && (
            <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-900 space-y-2">
              <p className="font-semibold">{formConflictWarning}</p>
              <button
                onClick={handleSaveTurma}
                className="px-3 py-1 bg-amber-600 text-white rounded-lg text-xs font-bold hover:bg-amber-700"
              >
                Confirmar Mesmo Assim (Override)
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Nome da Turma *</label>
              <input
                type="text"
                placeholder="Ex: Ballet Baby Class - Sábado"
                value={formTurmaNome}
                onChange={(e) => setFormTurmaNome(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Nível / Categoria *</label>
              <select
                value={formTurmaNivel}
                onChange={(e: any) => setFormTurmaNivel(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white"
              >
                <option value="Iniciante">Iniciante</option>
                <option value="Intermediário">Intermediário</option>
                <option value="Avançado">Avançado</option>
                <option value="Infantil">Infantil</option>
                <option value="Adulto">Adulto</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Sala de Aula *</label>
              <select
                value={formSala}
                onChange={(e) => setFormSala(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white"
              >
                <option value="Sala 1">Sala 1 (Tablado de Madeira)</option>
                <option value="Sala 2">Sala 2 (Espelhos Laterais)</option>
                <option value="Sala Principal">Sala Principal</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Horário (Início - Fim)</label>
              <div className="flex items-center gap-2">
                <input
                  type="time"
                  value={formHorarioInicio}
                  onChange={(e) => setFormHorarioInicio(e.target.value)}
                  className="p-2 border border-slate-300 rounded-lg flex-1"
                />
                <span>às</span>
                <input
                  type="time"
                  value={formHorarioFim}
                  onChange={(e) => setFormHorarioFim(e.target.value)}
                  className="p-2 border border-slate-300 rounded-lg flex-1"
                />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button
              onClick={() => setActiveScreen('TELA_1')}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              onClick={handleSaveTurma}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold"
            >
              Salvar Turma
            </button>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TELA 3: DETALHES DA TURMA */}
      {/* ===================================================================== */}
      {activeScreen === 'TELA_3' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-semibold text-indigo-600">Turma #{selectedTurma.id}</span>
              <h3 className="text-xl font-bold text-slate-900">{selectedTurma.nome}</h3>
              <p className="text-xs text-slate-500">{selectedTurma.nivel} • Período da {selectedTurma.periodo}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveScreen('TELA_5')}
                className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 shadow-sm"
              >
                Realizar Chamada de Hoje
              </button>
            </div>
          </div>

          {/* Estatísticas Rápidas */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Ocupação:</span>
              <span className="text-base font-bold text-slate-900">{selectedTurma.alunos.length}/{selectedTurma.capacidade_maxima}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Frequência Média:</span>
              <span className="text-base font-bold text-emerald-700">92%</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Média Comportamento:</span>
              <span className="text-base font-bold text-amber-600">4.8 ★</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Uniformes Completos:</span>
              <span className="text-base font-bold text-indigo-600">90%</span>
            </div>
          </div>

          {/* Lista de Alunos */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900">Alunos Matriculados ({selectedTurma.alunos.length})</h4>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
              {selectedTurma.alunos.map(aluno => (
                <div key={aluno.pessoa_id} className="p-3 bg-slate-50/50 flex items-center justify-between hover:bg-slate-50">
                  <div>
                    <span className="font-bold text-slate-900 block">{aluno.nome} ({aluno.idade} anos)</span>
                    <span className="text-slate-500 text-[11px]">Responsável: {aluno.cliente_nome} • Tel: {aluno.cliente_telefone}</span>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded text-[10px]">
                    Contrato Ativo
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TELA 5: CHAMADA DIGITAL & REGISTRO DE AULA */}
      {/* ===================================================================== */}
      {activeScreen === 'TELA_5' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-semibold text-indigo-600">Diário Digital de Classe (TELA 5)</span>
              <h3 className="text-lg font-bold text-slate-900">{selectedAula.turma_nome}</h3>
              <p className="text-xs text-slate-500">Plano: <strong>{selectedAula.plano_de_aula_titulo}</strong> • Prof: {selectedAula.professor_nome}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setAulaRegistros(aulaRegistros.map(r => ({ ...r, presenca: true, uniforme_completo: true })))}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
              >
                ✓ Marcar Todos Presentes & Uniforme OK
              </button>
            </div>
          </div>

          {/* Tabela de Alunos e Chamada */}
          <div className="space-y-3">
            {aulaRegistros.map((registro, idx) => (
              <div key={registro.aluno_id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 text-sm">{registro.aluno_nome}</span>
                  
                  {/* Presença */}
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 text-xs">Presença:</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = [...aulaRegistros];
                        updated[idx].presenca = true;
                        setAulaRegistros(updated);
                      }}
                      className={`px-3 py-1 rounded-lg font-bold transition ${registro.presenca ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}
                    >
                      Presente
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = [...aulaRegistros];
                        updated[idx].presenca = false;
                        setAulaRegistros(updated);
                      }}
                      className={`px-3 py-1 rounded-lg font-bold transition ${!registro.presenca ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-600'}`}
                    >
                      Ausente
                    </button>
                  </div>
                </div>

                {registro.presenca && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-200/60">
                    {/* Uniforme */}
                    <div>
                      <span className="font-semibold text-slate-700 block mb-1">Uniforme Completo *</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...aulaRegistros];
                            updated[idx].uniforme_completo = true;
                            setAulaRegistros(updated);
                          }}
                          className={`px-2.5 py-1 rounded font-semibold ${registro.uniforme_completo ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'}`}
                        >
                          Completo
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...aulaRegistros];
                            updated[idx].uniforme_completo = false;
                            setAulaRegistros(updated);
                          }}
                          className={`px-2.5 py-1 rounded font-semibold ${!registro.uniforme_completo ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-700'}`}
                        >
                          Incompleto
                        </button>
                      </div>
                      {!registro.uniforme_completo && (
                        <input
                          type="text"
                          placeholder="Motivo (ex: faltou sapatilha)..."
                          value={registro.uniforme_comentario || ''}
                          onChange={(e) => {
                            const updated = [...aulaRegistros];
                            updated[idx].uniforme_comentario = e.target.value;
                            setAulaRegistros(updated);
                          }}
                          className="mt-1.5 w-full p-1.5 border border-slate-300 rounded text-xs"
                        />
                      )}
                    </div>

                    {/* Comportamento (1-5 estrelas) */}
                    <div>
                      <span className="font-semibold text-slate-700 block mb-1">Avaliação de Comportamento (1-5★)</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => {
                              const updated = [...aulaRegistros];
                              updated[idx].comportamento_estrelas = star;
                              setAulaRegistros(updated);
                            }}
                            className="p-1 hover:scale-110 transition"
                          >
                            <Star className={`w-4 h-4 ${star <= (registro.comportamento_estrelas || 0) ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`} />
                          </button>
                        ))}
                        <span className="text-[11px] text-slate-500 ml-1">
                          {registro.comportamento_estrelas > 0 ? `${registro.comportamento_estrelas} estrelas` : 'Não avaliado'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Concluir Aula com SHA-256 */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-slate-700">Classificação da Aula:</span>
              <select
                value={aulaClassificacao}
                onChange={(e: any) => setAulaClassificacao(e.target.value)}
                className="p-1.5 border border-slate-300 rounded-lg text-xs"
              >
                <option value="sucesso">✓ Sucesso (Evolução Positiva)</option>
                <option value="atencao">⚠️ Atenção da Coordenação</option>
                <option value="agenda">🔴 Agenda Reunião Urgente</option>
              </select>
            </div>

            <button
              onClick={handleConcluirChamada}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              Concluir Aula & Gerar SHA-256
            </button>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CADASTRO RÁPIDO DE CONTATO (LEADS) */}
      {/* ===================================================================== */}
      {activeScreen === 'CONTATOS' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Cadastro Rápido de Contato & Gestão de Leads (Balcão)</h3>
            <p className="text-xs text-slate-500">
              Captura imediata sem travas restritivas (RN-CONT-001). Nenhum campo é obrigatório para não perder oportunidade de venda.
            </p>
          </div>

          {/* Formulário Rápido */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Nome do Prospect</label>
              <input
                type="text"
                placeholder="Ex: Fernanda Lima"
                value={novoContatoNome}
                onChange={(e) => setNovoContatoNome(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Telefone / WhatsApp</label>
              <input
                type="text"
                placeholder="(11) 98888-0000"
                value={novoContatoTelefone}
                onChange={(e) => setNovoContatoTelefone(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">E-mail</label>
              <input
                type="email"
                placeholder="email@exemplo.com"
                value={novoContatoEmail}
                onChange={(e) => setNovoContatoEmail(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleSalvarContato}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition"
              >
                + Salvar Contato Rápido
              </button>
            </div>
          </div>

          {/* Lista de Contatos */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Leads Registrados ({contatos.length})</h4>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
              {contatos.map((c) => (
                <div key={c.id} className="p-3 flex items-center justify-between hover:bg-slate-50">
                  <div>
                    <span className="font-bold text-slate-900 block">{c.nome} {c.sobrenome || ''}</span>
                    <span className="text-slate-500 text-[11px]">Tel: {c.telefone || 'N/A'} • Email: {c.email || 'N/A'} • Origem: {c.origem}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                      {c.status}
                    </span>
                    {c.status !== 'convertido' && (
                      <button
                        onClick={() => handleConverterEmPessoa(c)}
                        className="px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-bold text-xs"
                      >
                        ↗️ Converter em PESSOA
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TELA 6: PLANOS DE AULA */}
      {/* ===================================================================== */}
      {activeScreen === 'TELA_6' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Biblioteca Institucional de Planos de Aula (TELA 6)</h3>
            <p className="text-xs text-slate-500">
              Conteúdo pedagógico submetido por professores e aprovado por coordenadores (RN-005 / RN-PLAN-001).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {planos.map((p) => (
              <div key={p.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 block truncate">{p.titulo}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${p.status === 'aprovado' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {p.status}
                  </span>
                </div>
                <p className="text-slate-600 line-clamp-2">{p.conteudo}</p>
                <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                  <span>Autor: <strong>{p.professor_autor_nome}</strong></span> • <span>{p.duracao_minutos} min</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
