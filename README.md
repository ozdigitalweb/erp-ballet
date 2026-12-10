# 🩰 ERP Ballet Studio — Hub de Arquitetura & Prototipação

Plataforma interativa de **especificação técnica, modelagem de dados, laboratório orientado a objetos e prototipação funcional** para o **ERP Ballet Studio**, projetada para alinhar **Product Owner (PO)**, **Product Manager (PM)** e **Desenvolvedores** desde a concepção até a entrega do produto.

---

## 📋 Índice

1. [Visão Geral do Projeto](#-visão-geral-do-projeto)
2. [Roadmap Completo de MVPs](#-roadmap-completo-de-mvps)
3. [Escopo Funcional do MVP 1.0 (Telas 1 a 6 + Leads)](#-escopo-funcional-do-mvp-10-telas-1-a-6--leads)
4. [Arquitetura Orientada a Objetos (8 Classes em 3 Níveis)](#-arquitetura-orientada-a-objetos-8-classes-em-3-níveis)
5. [Matriz de Perfis e Controle de Acesso (RBAC)](#-matriz-de-perfis-e-controle-de-acesso-rbac)
6. [Modelagem Relacional PostgreSQL](#-modelagem-relacional-postgresql)
7. [Módulos Disponíveis neste Hub Interativo](#-módulos-disponíveis-neste-hub-interativo)
8. [Stack Tecnológica e Estrutura do Repositório](#-stack-tecnológica-e-estrutura-do-repositório)
9. [Como Executar Localmente](#-como-executar-localmente)

---

## 🎯 Visão Geral do Projeto

O **ERP Ballet Studio** nasceu para digitalizar e auditar toda a operação de uma escola de dança — da captação rápida de leads no balcão até a gestão pedagógica de turmas, planos de aula, chamadas digitais com integridade criptográfica e evolução futura para financeiro, aplicativo do aluno, espetáculos e e-commerce.

| Metadado | Definição |
| :--- | :--- |
| **Produto** | ERP Ballet Studio |
| **Versão Atual do Hub** | `MVP 1.0` — Fundação Pedagógica |
| **Data da Especificação** | 19 de dezembro de 2025 |
| **Início da Codificação** | 17 de janeiro de 2026 |
| **Prazo Alvo (MVP 1.0)** | 30 de junho de 2026 |
| **Stack Alvo** | React + TypeScript + Tailwind CSS + Node.js/Express + PostgreSQL |
| **Ambiente de Teste** | [https://erp-ballet.ai.studio/](https://erp-ballet.ai.studio/) |

---

## 🗺️ Roadmap Completo de MVPs

A evolução do ERP Ballet Studio é dividida em entregas incrementais para garantir valor rápido em produção sem comprometer a solidez da arquitetura base:

### 🟢 MVP 1.0 — Fundação Pedagógica *(Em Prototipação / Escopo Atual)*
**Prazo:** 30 de junho de 2026  
**Objetivo:** Entregar a espinha dorsal acadêmica e cadastral da escola de ballet, substituindo planilhas e listas em papel.
- **Gestão de Pessoas & 10 Perfis (RBAC):** Cadastro centralizado por CPF único com suporte a múltiplos papéis simultâneos por pessoa física (RN-002).
- **Contatos Rápidos & Gestão de Leads:** Captura ágil no balcão, telefone, WhatsApp ou site sem travas restritivas de CPF (RN-001), com fluxo de conversão direta para `Pessoa`.
- **Planos de Aula & Workflow Editorial:** Criação de planos por professores e aprovação/rejeição com versionamento pelo Coordenador.
- **Gestão de Turmas & Conflitos:** Cadastro completo de turmas com múltiplos horários, salas, professores (titular/auxiliar) e detecção de choques de sala/horário.
- **Diário de Classe & Chamada Digital (Telas 1 a 6):** Presença obrigatória, checagem de uniforme (com justificativa condicional), avaliação de comportamento (1 a 5★) e relatos de aula.
- **Núcleo OO & Auditoria Criptográfica:** Implementação das 8 classes base, geração de hash **SHA-256** por evento, log *append-only* e timer de **timeout de 12 horas (43.200s)** para conclusão de chamadas.

---

### 🔵 MVP 1.1 — Financeiro Básico & Refinamento de Agenda
**Objetivo:** Viabilizar a operação administrativa/financeira e eliminar os *stubs* iniciais da camada de agenda.
- **Contratos e Mensalidades:** Emissão de contratos vinculados ao perfil `CLIENTE` (pagador) e `ALUNO` (beneficiário).
- **Cobrança e Baixa de Pagamentos:** Controle de status de contrato (`ativo`, `vencendo`, `vencido`), fluxo de caixa básico e inadimplência.
- **Motor Real de `Agenda` e `Plano_de_Aula`:** Substituição dos *stubs* do MVP 1.0 por validação completa de grade horária, bloqueio rígido de conflitos de sala/professor e matriz curricular por nível.
- **Relatórios Administrativos e Pedagógicos:** Exportação de frequência, ocupação de salas e receitas por turma.

---

### 🟣 MVP 1.2 — Experiência de Balcão & Aulas Experimentais
**Objetivo:** Converter mais visitantes e leads em matrículas ativas.
- **Agendamento de Aula Experimental (`VISITANTE`):** Fluxo dedicado para convidar leads e visitantes para aulas avulsas supervisionadas.
- **Autorização de Entrada/Saída:** Validação pelo `RESPONSAVEL` e `CLIENTE` para entrada de acompanhantes e visitantes na escola.
- **Funil Comercial (CRM Leve):** Acompanhamento de estágios do lead (`novo` → `contatado` → `convertido` / `perdido`) com histórico de atendimento.

---

### 🟠 MVP 2.0 — Aplicativo Mobile & Avaliação Avançada
**Objetivo:** Levar a experiência pedagógica para o celular de professores, alunos e responsáveis.
- **App Mobile para Professores:** Chamada digital offline-first em sala de aula com sincronização automática.
- **Avaliação Técnica Avançada (0 a 10★):** Evolução da escala de 1–5★ do MVP 1.0 para rubricas detalhadas de técnica clássica, musicalidade, postura e disciplina.
- **Notificações Push em Tempo Real:** Alertas automáticos de falta, uniforme incompleto, timeout de aula e comunicados da coordenação.
- **Portal de Frequência para Alunos e Responsáveis:** Consulta de agenda pessoal, presenças e feedback dos professores.

---

### 🔴 MVP 3.0 — Gestão de Espetáculos & App do Aluno
**Objetivo:** Ativar a classe `Evento_Espetaculo` e digitalizar a produção anual de apresentações da escola.
- **Módulo Completo de Espetáculos (`Espetaculo` + `Evento_Espetaculo`):** Gestão de elencos, coreografias, ensaios extras, trilhas e camarins.
- **Controle de Figurinos:** Inventário de figurinos por aluno, medidas, entregas e devoluções.
- **App do Aluno (Versão Completa):** Acesso direto de `ALUNO` e `RESPONSAVEL` ao cronograma de ensaios, avisos de espetáculo, histórico de evolução e carteirinha digital.
- **Auditoria Completa de Eventos:** Rastreabilidade SHA-256 e timer de confirmação aplicados também a ensaios e apresentações.

---

### 🟡 MVP 4.0 — E-Commerce, Bilheteria & Sistema de Créditos
**Objetivo:** Monetização digital integrada ao ecossistema do estúdio.
- **Loja Virtual / E-Commerce:** Venda de uniformes oficiais, sapatilhas, collants, acessórios e figurinos.
- **Bilheteria de Espetáculos:** Venda e emissão de ingressos online com QR Code vinculados a `Evento_Espetaculo`.
- **Pacotes e Sistema de Créditos:** Compra de créditos para aulas avulsas, workshops e reposições automáticas.

---

### 📊 Resumo Comparativo dos MVPs

| Versão | Nome do Marco | Foco Principal | Classes / Módulos-Chave | Status |
| :--- | :--- | :--- | :--- | :--- |
| **MVP 1.0** | Fundação Pedagógica | Pessoas, Leads, Turmas, Planos e Chamada Digital | 8 Classes OO, `Evento_Aula`, PostgreSQL, SHA-256 | 🟢 **Em Prototipação** |
| **MVP 1.1** | Financeiro & Agenda Real | Contratos, mensalidades e validação real de choque | `Agenda`, `Plano_de_Aula`, Contratos | 🔵 Planejado |
| **MVP 1.2** | Balcão & Experimentais | Aulas experimentais e controle de visitantes | `VISITANTE`, Funil CRM | 🟣 Planejado |
| **MVP 2.0** | Mobile & Avaliação 0–10★ | App docente/discente e avaliação técnica estendida | Mobile Sync, Push, Rubricas 0–10★ | 🟠 Planejado |
| **MVP 3.0** | Espetáculos & App do Aluno | Produção artística, ensaios e figurinos | `Espetaculo`, `Evento_Espetaculo` | 🔴 Planejado |
| **MVP 4.0** | E-Commerce & Créditos | Loja, ingressos de espetáculos e aulas por crédito | Loja, Ingressos, Carteira de Créditos | 🟡 Planejado |

---

## 🖥️ Escopo Funcional do MVP 1.0 (Telas 1 a 6 + Leads)

O protótipo do **MVP 1.0** contempla 6 telas pedagógicas principais e o módulo de captura de leads:

1. **TELA 1 — Listagem de Turmas**
   - Busca em tempo real (debounce de 300ms), filtros combinados por Status, Nível e Período, contadores dinâmicos e cards com taxa de ocupação.
2. **TELA 2 — Cadastro / Edição de Turma**
   - Validação de nome único, capacidade máxima, associação de professor titular e detecção automática de conflito de sala/horário.
3. **TELA 3 — Detalhes da Turma**
   - Estatísticas em tempo real (% frequência, % uniformes completos, média de estrelas), lista de alunos matriculados e status contratual (`ativo`, `vencendo`, `vencido`).
4. **TELA 4 — Agenda / Listagem de Aulas**
   - Histórico e programação das aulas da turma com badges de status (`pendente`, `concluido`, `timeout`), hash SHA-256 e atalho direto para a chamada.
5. **TELA 5 — Registro de Aula (Chamada Digital)**
   - **Presença** (obrigatória para todos os alunos — bloqueia envio se houver pendência), **Uniforme completo** (obrigatório, com justificativa se incompleto), **Comportamento** (1 a 5 estrelas), **Relatos** (`sucesso`, `atencao`, `agenda`) e geração imediata de hash **SHA-256**.
6. **TELA 6 — Biblioteca de Planos de Aula**
   - Repositório institucional com objetivos, exercícios, músicas, duração e workflow de aprovação entre `PROFESSOR` (autor) e `COORDENADOR` (aprovador).
7. **Módulo Complementar — Contatos Rápidos & Leads**
   - Captura sem travas restritivas (`balcao`, `telefone`, `whatsapp`, `site`) com conversão em um clique para `Pessoa`.

---

## 🧩 Arquitetura Orientada a Objetos (8 Classes em 3 Níveis)

O núcleo de domínio (`src/models/classes.ts`) segue a **Regra de Ouro da Instanciação**: *classes de níveis superiores sempre consomem métodos `GET` dos níveis inferiores e nunca o contrário*.

```text
┌────────────────────────────────────────────────────────────────────────┐
│ NÍVEL 0 — FUNDAÇÃO (Classes Base / Independentes)                      │
│ [Modelo]          [Agenda*]            [Plano_de_Aula*]     [Evento]   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ (dependem de)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ NÍVEL 1 — CONSTRUÇÃO (Classes Dependentes Simples)                     │
│ [Aula]                                 [Espetaculo]                    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ (compõem via GET em tempo real)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ NÍVEL 2 — TOPO DA HIERARQUIA (Classes Compostas)                       │
│ [Evento_Aula]                          [Evento_Espetaculo]             │
└────────────────────────────────────────────────────────────────────────┘
* No MVP 1.0, Agenda e Plano_de_Aula atuam como Stubs retornando TRUE.
```

### Regras Críticas Implementadas no Motor OO
- **Controle de Ativação em `Modelo`:** Apenas `DIRETOR`, `COORDENADOR` ou `ADMINISTRATIVO` podem alterar `modeloAtivo`.
- **Agendamento Vazio (`numeroDePessoas == 0`):** Não bloqueia a criação do evento, mas define `evento_permite_agendamento = false`, exibe alerta e gera notificações automáticas para `PESSOA_PROFESSOR` e `PESSOA_COORDENADOR`.
- **Integridade Criptográfica (SHA-256):** Toda criação, conclusão ou timeout em `Evento_Aula` calcula um hash SHA-256 de 64 caracteres hexadecimais e grava um registro *append-only* em `Evento.log_auditoria`.
- **Ciclo de Timeout de 12 Horas (`43.200s`):** Ao instanciar `Evento_Aula`, inicia-se um timer regressivo. Caso `concluirEvento()` não seja acionado dentro de 12h, `tratarTimeout()` altera o status para `timeout`, marca `pendente_revisao = true` e notifica a coordenação.

---

## 🛡️ Matriz de Perfis e Controle de Acesso (RBAC)

O sistema adota **10 perfis cumulativos** (Níveis 1 a 9). Uma mesma pessoa física (identificada por CPF único) pode acumular múltiplos papéis simultaneamente:

| Perfil | Nível | Responsabilidade Principal | Restrição Chave |
| :--- | :---: | :--- | :--- |
| `DIRETOR` | **9** | Acesso total (Estratégico, Pedagógico, Financeiro, Auditoria) | Nenhuma |
| `ADMINISTRATIVO` | **8** | Financeiro, faturamento, contratos e cadastros | Pedagógico apenas leitura |
| `COORDENADOR` | **7** | Turmas, professores, aulas e aprovação de planos | Sem edição financeira |
| `PROFESSOR` | **5** | Planos de aula, chamada digital, comportamento e relatos | Apenas turmas atribuídas |
| `ATENDIMENTO` | **3** | Balcão, contatos rápidos e conversão de leads | Não altera contratos/pedagógico |
| `FUNCIONARIO` | **2** | Apoio operacional e suporte escolar | Sem financeiro nem criação de pessoas |
| `CLIENTE` | **1** | Titular contratante / pagador | Sem acesso ao backoffice |
| `RESPONSAVEL` | **1** | Responsável legal e autorização de entrada/saída | Sem acesso financeiro/outros alunos |
| `ALUNO` | **1** | Estudante matriculado | Apenas própria agenda e frequência |
| `VISITANTE` | **1** | Convidado ou prospect para aula experimental | Requer supervisão e autorização |

---

## 🗄️ Modelagem Relacional PostgreSQL

O DDL completo encontra-se em `src/data/postgresSchema.ts` (compatível com **PostgreSQL 14+**, **Supabase**, **Cloud SQL** e **AWS RDS**) e inclui:
- `contatos`: Captura rápida de leads sem obrigatoriedade de CPF.
- `pessoas`: Núcleo com `cpf` como Chave Primária, e-mail único e referências a `cliente_cpf` e `responsavel_cpf`.
- `perfis` e `pessoa_perfis`: Seed automático dos 10 perfis e relacionamento N:N.
- `planos_de_aula`: Biblioteca com status (`pendente_aprovacao`, `aprovado`, `rejeitado`) e versionamento.
- `turmas`, `turma_horarios`, `turma_professores`, `turma_alunos`: Grade completa e matrículas.
- `aulas` e `aula_registros_alunos`: Registro de chamada, uniforme, estrelas (0–5) e hash SHA-256.
- `auditoria_logs`: Protegida pela trigger `trg_proteger_auditoria` (`BEFORE UPDATE OR DELETE`), garantindo imutabilidade **Append-Only** no banco.

---

## 🧪 Módulos Disponíveis neste Hub Interativo

🔗 **Acesse o ambiente de teste online:** [https://erp-ballet.ai.studio/](https://erp-ballet.ai.studio/)

Ao abrir a aplicação, você tem acesso a 5 abas integradas:
1. **📄 Documento PO/PM & Dev:** Especificação completa com filtros de leitura (Visão Completa, Desenvolvedor Jr, PO & PM, PostgreSQL) e suporte à impressão/PDF.
2. **🩰 Protótipo Telas 1 a 6:** Simulador funcional com troca de perfil (`Coordenador`, `Professor`, `Diretor`), cadastro de turma com detecção de conflitos, chamada digital com SHA-256 e gestão de leads.
3. **🧩 Motor de Classes OO:** Laboratório interativo para instanciar as 8 classes em cascata, simular `numeroDePessoas == 0`, inspecionar hashes SHA-256 e acelerar o timeout de 12 horas.
4. **🗄️ PostgreSQL Schema:** Visualizador do DDL completo com cópia em 1 clique e consultas SQL de exemplo (busca com `LIKE`, choque de horários `OVERLAPS`, estatísticas em tempo real e auditoria).
5. **👥 Perfis (10 Papéis):** Explorer interativo de permissões, níveis hierárquicos e restrições por perfil.

---

## 🛠️ Stack Tecnológica e Estrutura do Repositório

- **Frontend:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, Lucide Icons
- **Motor OO & Dados:** TypeScript puro com Web Crypto API (`crypto.subtle.digest` para SHA-256)

```text
├── index.html
├── metadata.json
├── package.json
├── README.md
└── src/
    ├── App.tsx                                # Navegação principal das 5 abas do Hub
    ├── types.ts                               # Tipagens de domínio (Pessoas, Turmas, Aulas, Perfis, Logs)
    ├── models/
    │   └── classes.ts                         # Implementação das 8 classes OO em 3 níveis + SHA-256 + Timeout
    ├── data/
    │   ├── mockData.ts                        # Dados realistas iniciais e definição dos 10 perfis
    │   └── postgresSchema.ts                  # DDL PostgreSQL completo, triggers e queries de exemplo
    └── components/
        ├── DocumentViewer.tsx                 # Documento orientador PO/PM & Dev Jr
        ├── PrototypeApp.tsx                   # Protótipo interativo das Telas 1 a 6 + Leads
        ├── ClassArchitectureWorkbench.tsx     # Laboratório de testes do Motor OO
        ├── DatabaseSchemaViewer.tsx           # Visualizador do schema PostgreSQL e queries
        └── RoleMatrixViewer.tsx               # Matriz interativa dos 10 perfis (RBAC)
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- **Node.js** 18+ (ou Bun)
- **npm** ou **bun**

### Passos

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar o servidor de desenvolvimento (porta 3000)
npm run dev

# 3. Verificar tipagem TypeScript
npm run lint

# 4. Gerar build de produção
npm run build
```

Acesse no navegador: `http://localhost:3000`
