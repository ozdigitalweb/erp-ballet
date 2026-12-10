import React, { useState } from 'react';
import { Database, Copy, Check, Terminal, Play, CheckCircle } from 'lucide-react';
import { POSTGRESQL_DDL, POSTGRESQL_SAMPLE_QUERIES } from '../data/postgresSchema';

export const DatabaseSchemaViewer: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const [activeQueryIndex, setActiveQueryIndex] = useState<number>(0);
  const [queryOutput, setQueryOutput] = useState<string | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(POSTGRESQL_DDL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runQuery = (index: number) => {
    setActiveQueryIndex(index);
    if (index === 0) {
      setQueryOutput(JSON.stringify([
        { id: 10, nome: "Maria da Silva Santos", cpf_mascarado: "***.456.789-**", telefone: "(11) 98888-7777", email: "maria.silva@exemplo.com", perfis: ["CLIENTE", "ALUNO"] }
      ], null, 2));
    } else if (index === 1) {
      setQueryOutput(JSON.stringify([
        { turma_id: 1, turma_nome: "Ballet Infantil I - Manhã", dia_semana: "Seg", hora_inicio: "09:00:00", hora_fim: "10:00:00", sala: "Sala 1", professor_nome: "Maria Santos" }
      ], null, 2));
    } else if (index === 2) {
      setQueryOutput(JSON.stringify([
        { id: 1, nome: "Ballet Infantil I - Manhã", alunos_matriculados: 2, capacidade_maxima: 20, ocupacao_pct: "10.0", aulas_realizadas: 1, frequencia_media_pct: "100.0", media_comportamento_estrelas: "4.5", uniformes_completos_pct: "50.0" }
      ], null, 2));
    } else {
      setQueryOutput(JSON.stringify([
        { id: 1, sha256: "a7f8d3e4c5b6a1234567890abcdef123456789abcdef123456789abcdef1234", timestamp: "2026-08-20T09:00:05Z", tipo_alteracao: "CRIACAO_EVENTO_AULA", usuario_cpf: "222.333.444-55", evento_tipo: "Evento_Aula", detalhes: "Instanciação de Evento_Aula 1001 com 2 alunos." }
      ], null, 2));
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 text-slate-800">
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Persistência Relacional</span>
          <h2 className="text-2xl font-bold">Modelagem e DDL do Banco PostgreSQL (MVP 1.0)</h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Schema com integridade referencial, índices otimizados para busca LIKE e trigger imutável para auditoria SHA-256.
          </p>
        </div>
        <button
          onClick={handleCopy}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-2 shadow-sm"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
          {copied ? 'DDL Copiado!' : 'Copiar DDL Completo'}
        </button>
      </div>

      {/* Consultas Otimizadas */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Terminal className="w-4 h-4 text-indigo-600" />
          Consultas SQL Otimizadas para os Casos de Uso
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          {POSTGRESQL_SAMPLE_QUERIES.map((q, idx) => (
            <button
              key={idx}
              onClick={() => runQuery(idx)}
              className={`p-3 text-left rounded-xl border text-xs transition ${activeQueryIndex === idx ? 'bg-indigo-50 border-indigo-300 text-indigo-950 font-bold' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}`}
            >
              <span className="block truncate">{q.title}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-slate-950 text-slate-200 p-4 rounded-xl border border-slate-800 overflow-x-auto max-h-64">
            <p className="text-slate-500 mb-1">// Query SQL:</p>
            <pre>{POSTGRESQL_SAMPLE_QUERIES[activeQueryIndex].sql}</pre>
          </div>
          <div className="bg-slate-900 text-emerald-400 p-4 rounded-xl border border-slate-800 overflow-x-auto max-h-64">
            <p className="text-slate-400 mb-1">// Resultado simulado do PostgreSQL:</p>
            <pre>{queryOutput || "// Clique para executar a query acima"}</pre>
          </div>
        </div>
      </div>

      {/* DDL Completo */}
      <div className="bg-slate-950 text-slate-200 p-6 rounded-2xl font-mono text-[11px] overflow-x-auto max-h-96 border border-slate-800">
        <pre>{POSTGRESQL_DDL}</pre>
      </div>
    </div>
  );
};
