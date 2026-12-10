import React, { useState } from 'react';
import { Layers, Play, RefreshCw, CheckCircle, AlertTriangle, Clock, Lock, Sparkles, Terminal } from 'lucide-react';
import { Modelo, Agenda, Plano_de_Aula, Evento, Aula, Evento_Aula, gerarHashSHA256 } from '../models/classes';
import { INITIAL_PESSOAS, INITIAL_PLANOS_DE_AULA } from '../data/mockData';
import { LogAuditoria, NotificacaoSistema } from '../types';

export const ClassArchitectureWorkbench: React.FC = () => {
  const [selectedStudentCount, setSelectedStudentCount] = useState<number>(2);
  const [selectedProfile, setSelectedProfile] = useState<'COORDENADOR' | 'PROFESSOR' | 'ALUNO'>('COORDENADOR');
  const [isInstantiating, setIsInstantiating] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{
    sucesso: boolean;
    sha256?: string;
    logs?: LogAuditoria[];
    notificacoes?: NotificacaoSistema[];
    permiteAgendamento?: boolean;
    statusFinal?: string;
    mensagem?: string;
  } | null>(null);

  const [activeTab, setActiveTab] = useState<'tester' | 'code'>('tester');
  const [simulatedTime, setSimulatedTime] = useState<number>(0);
  const [hasTimeout, setHasTimeout] = useState<boolean>(false);

  const executeInstantiationTest = async () => {
    setIsInstantiating(true);
    setHasTimeout(false);
    setSimulatedTime(0);

    try {
      // 1. Criar Nível 0 (Base)
      const modelo = new Modelo(INITIAL_PLANOS_DE_AULA);
      const agenda = new Agenda();
      const planoDeAula = new Plano_de_Aula();
      
      const alunosParaEvento = INITIAL_PESSOAS.slice(0, selectedStudentCount);
      const evento = new Evento(alunosParaEvento, ['ALUNO']);

      // 2. Criar Nível 1 (Dependente)
      const aula = new Aula(modelo, agenda, planoDeAula, alunosParaEvento);

      // 3. Criar Nível 2 (Composta) com validação em cascata
      const res = await Evento_Aula.tentarInstanciarEventoAula(
        `AULA-TEST-${Date.now().toString().slice(-4)}`,
        evento,
        aula,
        new Date().toISOString(),
        `USUARIO_${selectedProfile}`
      );

      if (res.sucesso && res.instancia) {
        setTestResult({
          sucesso: true,
          sha256: res.instancia.getSha256Unico(),
          logs: evento.getLogAuditoria(),
          notificacoes: res.notificacoes || [],
          permiteAgendamento: res.instancia.getEventoPermiteAgendamento(),
          statusFinal: res.instancia.getStatusFinalizacao(),
          mensagem: "✓ Instanciação executada com sucesso! Métodos GET validados.",
        });
      } else {
        setTestResult({
          sucesso: false,
          mensagem: res.erro || "Falha na instanciação",
        });
      }
    } catch (err: any) {
      setTestResult({
        sucesso: false,
        mensagem: err.message,
      });
    } finally {
      setIsInstantiating(false);
    }
  };

  const triggerFastForwardTimeout = async () => {
    setSimulatedTime(43200);
    setHasTimeout(true);
    if (testResult) {
      const novoHash = await gerarHashSHA256(`TIMEOUT|${Date.now()}`);
      setTestResult(prev => prev ? {
        ...prev,
        statusFinal: 'timeout',
        sha256: novoHash,
        notificacoes: [
          ...(prev.notificacoes || []),
          {
            id: `TIMEOUT-${Date.now()}`,
            timestamp: new Date().toISOString(),
            destinatario: 'PESSOA_COORDENADOR',
            tipo: 'erro',
            mensagem: 'Evento encerrou por timeout de 12 horas (43200s) sem conclusão pelo professor. Status: pendente_revisao.',
            lida: false
          }
        ]
      } : null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 text-slate-800">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-md">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Laboratório OO</span>
            <h2 className="text-2xl font-bold">Motor de Classes & Validação em Tempo Real (Dev Jr)</h2>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Simule a instanciação das 8 classes, teste a regra crítica de <code>numeroDePessoas == 0</code>, visualize a geração de hash SHA-256 e dispare o timer de 12 horas.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('tester')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${activeTab === 'tester' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          🧪 Simulador de Instanciação & Testes
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${activeTab === 'code' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
        >
          💻 Código-Fonte das 8 Classes (JS/TS)
        </button>
      </div>

      {activeTab === 'tester' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Painel de Configuração do Teste */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-600" />
              Parâmetros de Teste de Instanciação
            </h3>

            {/* Número de pessoas */}
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Quantidade de Alunos no Evento:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedStudentCount(0)}
                  className={`p-2 rounded-lg border text-xs font-bold transition ${selectedStudentCount === 0 ? 'bg-red-50 border-red-400 text-red-700 ring-2 ring-red-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
                >
                  0 Alunos (Teste Crítico)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedStudentCount(2)}
                  className={`p-2 rounded-lg border text-xs font-bold transition ${selectedStudentCount === 2 ? 'bg-indigo-50 border-indigo-400 text-indigo-700 ring-2 ring-indigo-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
                >
                  2 Alunos (Padrão)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedStudentCount(5)}
                  className={`p-2 rounded-lg border text-xs font-bold transition ${selectedStudentCount === 5 ? 'bg-indigo-50 border-indigo-400 text-indigo-700 ring-2 ring-indigo-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
                >
                  5 Alunos (Turma Cheia)
                </button>
              </div>
              {selectedStudentCount === 0 && (
                <p className="text-[11px] text-amber-700 mt-1.5 font-medium">
                  ⚠️ <strong>Regra 3:</strong> <code>numeroDePessoas == 0</code> permite criar o evento, mas define <code>evento_permite_agendamento = false</code> e notifica Professor + Coordenação.
                </p>
              )}
            </div>

            {/* Perfil que executa */}
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Perfil Solicitante da Operação:
              </label>
              <select
                value={selectedProfile}
                onChange={(e: any) => setSelectedProfile(e.target.value)}
                className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
              >
                <option value="COORDENADOR">Coordenador (Nível 7 - Acesso Total Pedagógico)</option>
                <option value="PROFESSOR">Professor (Nível 5 - Operacional)</option>
                <option value="ALUNO">Aluno (Nível 1 - Sem Permissão de Criação)</option>
              </select>
            </div>

            {/* Botão de Disparo */}
            <button
              onClick={executeInstantiationTest}
              disabled={isInstantiating}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition"
            >
              {isInstantiating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              Executar Instanciação & Validação OO
            </button>

            {/* Acelerador de Timeout */}
            {testResult && testResult.sucesso && (
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <span className="text-xs font-semibold text-slate-700 block flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  Simulador de Timeout (43200s / 12 Horas)
                </span>
                <p className="text-[11px] text-slate-500">
                  Tempo atual decorrido: <strong>{hasTimeout ? '12h (43200s) - EXPIRADO' : '0s / 43200s'}</strong>
                </p>
                <button
                  onClick={triggerFastForwardTimeout}
                  disabled={hasTimeout}
                  className={`w-full py-1.5 px-3 rounded-lg text-xs font-semibold border transition flex items-center justify-center gap-1.5 ${hasTimeout ? 'bg-slate-100 text-slate-400 border-slate-200' : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300'}`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {hasTimeout ? 'Timeout Disparado com Sucesso' : 'Avançar 12 Horas (Forçar Timeout)'}
                </button>
              </div>
            )}
          </div>

          {/* Painel de Resultados */}
          <div className="lg:col-span-7 space-y-4">
            {testResult ? (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Diagnóstico da Execução</span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${testResult.sucesso ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                    {testResult.sucesso ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                    {testResult.sucesso ? 'Sucesso na Cascata' : 'Falha na Validação'}
                  </span>
                </div>

                {/* Status e Agendamento */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block text-[11px]">Permite Agendamento:</span>
                    <span className={`font-bold ${testResult.permiteAgendamento ? 'text-emerald-700' : 'text-red-600'}`}>
                      {testResult.permiteAgendamento ? 'SIM (TRUE)' : 'NÃO (FALSE - Sem alunos)'}
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block text-[11px]">Status de Finalização:</span>
                    <span className={`font-bold uppercase ${testResult.statusFinal === 'concluido' ? 'text-emerald-700' : testResult.statusFinal === 'timeout' ? 'text-red-600 font-extrabold' : 'text-amber-700'}`}>
                      {testResult.statusFinal || 'pendente'}
                    </span>
                  </div>
                </div>

                {/* SHA-256 Hash */}
                {testResult.sha256 && (
                  <div className="p-3 bg-slate-900 text-white rounded-xl font-mono text-xs space-y-1">
                    <div className="flex items-center justify-between text-slate-400 text-[10px]">
                      <span className="flex items-center gap-1"><Lock className="w-3 h-3 text-indigo-400" /> HASH SHA-256 ÚNICO (64 CARACTERES):</span>
                      <span className="text-emerald-400">Válido</span>
                    </div>
                    <p className="break-all text-indigo-300 font-bold text-[11px]">{testResult.sha256}</p>
                  </div>
                )}

                {/* Notificações Disparadas */}
                {testResult.notificacoes && testResult.notificacoes.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-700 block">Notificações Disparadas Automaticamente:</span>
                    <div className="space-y-1.5">
                      {testResult.notificacoes.map((n, i) => (
                        <div key={i} className={`p-2.5 rounded-lg border text-xs flex items-start gap-2 ${n.tipo === 'erro' ? 'bg-red-50 border-red-200 text-red-900' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold block">Para: {n.destinatario}</span>
                            <span>{n.mensagem}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Log de Auditoria Gerado */}
                {testResult.logs && (
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-slate-700 block">Log de Auditoria (Append-Only):</span>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[11px] font-mono space-y-1 text-slate-700 max-h-36 overflow-y-auto">
                      {testResult.logs.map((log, idx) => (
                        <div key={idx} className="border-b border-slate-200/60 pb-1 last:border-0">
                          <span className="text-indigo-600 font-bold">[{log.tipo_alteracao}]</span> por <strong>{log.usuario}</strong>: {log.detalhes}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center text-slate-500 text-xs flex flex-col items-center justify-center space-y-2 h-72">
                <Terminal className="w-8 h-8 text-slate-300" />
                <p className="font-semibold text-slate-700">Aguardando disparo do teste.</p>
                <p className="max-w-xs">Configure os parâmetros à esquerda e clique em "Executar Instanciação" para validar a execução OO em tempo real.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-slate-950 text-slate-200 p-6 rounded-2xl font-mono text-xs overflow-x-auto max-h-[500px] border border-slate-800">
          <p className="text-slate-400 mb-2">// Código oficial das classes em /src/models/classes.ts</p>
          <pre>{`// Exemplo de Validação em Cascata
export class Evento_Aula {
  public static async tentarInstanciarEventoAula(id, evento, aula, dataHora) {
    if (!evento || !aula) throw new Error("Dependência nula");
    const numPessoas = evento.getNumeroDePessoas();
    const parametros = aula.getParametrosModelo();
    const permiteAgendar = numPessoas > 0;
    const sha256 = await gerarHashSHA256(dataHash);
    return new Evento_Aula(id, evento, aula, dataHora, sha256, permiteAgendar);
  }
}`}</pre>
        </div>
      )}
    </div>
  );
};
