import React, { useState } from 'react';
import { 
  FileText, Sparkles, Layers, Database, Shield, BookOpen, 
  Terminal, Users, HeartHandshake, CheckCircle2, ChevronRight
} from 'lucide-react';
import { DocumentViewer } from './components/DocumentViewer';
import { PrototypeApp } from './components/PrototypeApp';
import { ClassArchitectureWorkbench } from './components/ClassArchitectureWorkbench';
import { DatabaseSchemaViewer } from './components/DatabaseSchemaViewer';
import { RoleMatrixViewer } from './components/RoleMatrixViewer';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'document' | 'prototype' | 'workbench' | 'database' | 'roles'>('document');

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar Global */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo / Brand */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentTab('document')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 to-indigo-700 flex items-center justify-center text-white shadow-md">
                <span className="text-xl">🩰</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base tracking-tight text-slate-900">ERP Ballet Studio</span>
                  <span className="text-[10px] px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full font-bold">
                    MVP 1.0
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">Hub de Orientação & Prototipação</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/80 text-xs font-semibold">
              <button
                onClick={() => setCurrentTab('document')}
                className={`px-3.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${currentTab === 'document' ? 'bg-white text-indigo-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <FileText className="w-3.5 h-3.5" />
                Documento PO/PM & Dev
              </button>
              <button
                onClick={() => setCurrentTab('prototype')}
                className={`px-3.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${currentTab === 'prototype' ? 'bg-white text-indigo-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                Protótipo Telas 1 a 6
              </button>
              <button
                onClick={() => setCurrentTab('workbench')}
                className={`px-3.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${currentTab === 'workbench' ? 'bg-white text-indigo-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <Layers className="w-3.5 h-3.5 text-emerald-600" />
                Motor de Classes OO
              </button>
              <button
                onClick={() => setCurrentTab('database')}
                className={`px-3.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${currentTab === 'database' ? 'bg-white text-indigo-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <Database className="w-3.5 h-3.5" />
                PostgreSQL Schema
              </button>
              <button
                onClick={() => setCurrentTab('roles')}
                className={`px-3.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${currentTab === 'roles' ? 'bg-white text-indigo-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <Shield className="w-3.5 h-3.5 text-amber-600" />
                Perfis (10 Papéis)
              </button>
            </nav>

            {/* Ação Rápida */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentTab('prototype')}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Testar Protótipo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex overflow-x-auto gap-1 p-2 bg-slate-50 border-t border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setCurrentTab('document')}
            className={`px-3 py-1 rounded-lg shrink-0 ${currentTab === 'document' ? 'bg-indigo-600 text-white' : 'text-slate-700'}`}
          >
            📄 Documento
          </button>
          <button
            onClick={() => setCurrentTab('prototype')}
            className={`px-3 py-1 rounded-lg shrink-0 ${currentTab === 'prototype' ? 'bg-indigo-600 text-white' : 'text-slate-700'}`}
          >
            🩰 Protótipo
          </button>
          <button
            onClick={() => setCurrentTab('workbench')}
            className={`px-3 py-1 rounded-lg shrink-0 ${currentTab === 'workbench' ? 'bg-indigo-600 text-white' : 'text-slate-700'}`}
          >
            🧩 Classes OO
          </button>
          <button
            onClick={() => setCurrentTab('database')}
            className={`px-3 py-1 rounded-lg shrink-0 ${currentTab === 'database' ? 'bg-indigo-600 text-white' : 'text-slate-700'}`}
          >
            🗄️ PostgreSQL
          </button>
          <button
            onClick={() => setCurrentTab('roles')}
            className={`px-3 py-1 rounded-lg shrink-0 ${currentTab === 'roles' ? 'bg-indigo-600 text-white' : 'text-slate-700'}`}
          >
            👥 Perfis
          </button>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {currentTab === 'document' && (
          <DocumentViewer
            onNavigateToPrototype={() => setCurrentTab('prototype')}
            onNavigateToLab={() => setCurrentTab('workbench')}
          />
        )}

        {currentTab === 'prototype' && <PrototypeApp />}

        {currentTab === 'workbench' && <ClassArchitectureWorkbench />}

        {currentTab === 'database' && <DatabaseSchemaViewer />}

        {currentTab === 'roles' && <RoleMatrixViewer />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>ERP Ballet Studio — Especificação de Arquitetura & Prototipação MVP 1.0</span>
          <span>Entrega: 30 de junho de 2026 • Stack: React + JS/TS + PostgreSQL</span>
        </div>
      </footer>
    </div>
  );
}
