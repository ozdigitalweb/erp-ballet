import React, { useState } from 'react';
import { Shield, Check, X, AlertCircle } from 'lucide-react';
import { PROFILES_DEFINITIONS } from '../data/mockData';
import { ProfileType } from '../types';

export const RoleMatrixViewer: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<ProfileType>('COORDENADOR');

  const selectedProfileData = PROFILES_DEFINITIONS.find(p => p.name === selectedRole) || PROFILES_DEFINITIONS[0];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 text-slate-800">
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Controle de Acesso (RBAC)</span>
            <h2 className="text-2xl font-bold">Matriz de 10 Perfis e Permissões do Sistema</h2>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Arquitetura de múltiplos papéis (RN-002): uma pessoa física (CPF) pode acumular simultaneamente múltiplos perfis.
        </p>
      </div>

      {/* Seletor de Perfil */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {PROFILES_DEFINITIONS.map(p => (
          <button
            key={p.name}
            onClick={() => setSelectedRole(p.name)}
            className={`p-3 rounded-xl border text-xs text-left transition ${selectedRole === p.name ? 'bg-indigo-600 text-white border-indigo-600 font-bold shadow-md' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="truncate">{p.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${selectedRole === p.name ? 'bg-indigo-800 text-white' : 'bg-slate-100 text-slate-700'}`}>
                Nív {p.level}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Detalhes do Perfil Selecionado */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{selectedProfileData.label} (Nível {selectedProfileData.level})</h3>
            <p className="text-xs text-slate-600 mt-0.5">{selectedProfileData.description}</p>
          </div>
          <span className="px-3 py-1 bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold rounded-lg">
            Código: {selectedProfileData.name}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-2">
            <span className="font-bold text-emerald-900 block flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600" />
              Ações Permitidas / Responsabilidades:
            </span>
            <ul className="space-y-1 text-emerald-950">
              {selectedProfileData.allowedActions.map((action, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  {action}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-2">
            <span className="font-bold text-amber-900 block flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              Limitações e Restrições de Segurança:
            </span>
            <p className="text-amber-950 leading-relaxed">{selectedProfileData.limitations}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
