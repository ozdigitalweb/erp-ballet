/**
 * ERP BALLET STUDIO - ESQUEMA DE BANCO DE DADOS POSTGRESQL (MVP 1.0)
 * Modelagem Relacional Completa: DDL, Constraints, Índices, Triggers e Consultas Otimizadas
 */

export const POSTGRESQL_DDL = `-- ============================================================================
-- ERP BALLET STUDIO - POSTGRESQL DDL SCHEMA (MVP 1.0 - FUNDAÇÃO PEDAGÓGICA)
-- Compatível com PostgreSQL 14+, Supabase, Cloud SQL e AWS RDS
-- ============================================================================

-- Extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. TABELA CONTATO (Captura Rápida de Leads / Balcão & Telemarketing)
-- RN-001: Independente de PESSOA, campos flexíveis, sem validações restritivas
-- ============================================================================
CREATE TABLE IF NOT EXISTS contatos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100),
    sobrenome VARCHAR(155),
    apelido VARCHAR(50),
    cpf VARCHAR(14),
    telefone VARCHAR(20),
    email VARCHAR(255),
    pessoa_cpf VARCHAR(14), -- FK opcional para pessoas(cpf)
    data_criacao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    data_atualizacao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    atendente_id INTEGER,
    observacoes TEXT,
    origem VARCHAR(50) DEFAULT 'balcao' CHECK (origem IN ('balcao', 'telefone', 'whatsapp', 'site')),
    status VARCHAR(20) DEFAULT 'novo' NOT NULL CHECK (status IN ('novo', 'contatado', 'convertido', 'perdido'))
);

-- Índices de alta performance para busca LIKE
CREATE INDEX IF NOT EXISTS idx_contatos_nome ON contatos (LOWER(nome));
CREATE INDEX IF NOT EXISTS idx_contatos_telefone ON contatos (telefone);
CREATE INDEX IF NOT EXISTS idx_contatos_email ON contatos (LOWER(email));
CREATE INDEX IF NOT EXISTS idx_contatos_status ON contatos (status);

-- ============================================================================
-- 2. TABELA PESSOA (Núcleo Central do Sistema)
-- RN-001 / RN-PESS-001: CPF e Email únicos e obrigatórios
-- ============================================================================
CREATE TABLE IF NOT EXISTS pessoas (
    id SERIAL UNIQUE NOT NULL,
    cpf VARCHAR(14) PRIMARY KEY, -- Formato: 000.000.000-00 (PK)
    nome VARCHAR(255) NOT NULL,
    primeiro_nome VARCHAR(100),
    sobrenome VARCHAR(155),
    email VARCHAR(255) UNIQUE NOT NULL,
    telefone VARCHAR(20),
    logradouro VARCHAR(255),
    cidade VARCHAR(100),
    estado VARCHAR(2),
    cep VARCHAR(10),
    pais VARCHAR(50) DEFAULT 'Brasil',
    nome_de_usuario VARCHAR(50) UNIQUE,
    hash_senha VARCHAR(255) NOT NULL, -- Senha com hash criptográfico (bcrypt/argon2)
    data_criacao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    ultimo_acesso TIMESTAMP WITH TIME ZONE,
    status VARCHAR(30) DEFAULT 'pendente_verificacao' NOT NULL CHECK (status IN ('ativo', 'inativo', 'pendente_verificacao')),
    data_nascimento DATE,
    genero VARCHAR(20),
    foto_perfil VARCHAR(500),
    cliente_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE SET NULL, -- Responsável financeiro do aluno
    responsavel_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE SET NULL -- Responsável legal
);

-- Índices de busca por LIKE otimizados
CREATE INDEX IF NOT EXISTS idx_pessoas_nome_trgm ON pessoas (LOWER(nome));
CREATE INDEX IF NOT EXISTS idx_pessoas_email ON pessoas (LOWER(email));
CREATE INDEX IF NOT EXISTS idx_pessoas_telefone ON pessoas (telefone);

-- Adicionar FK de contatos para pessoas após a tabela existir
ALTER TABLE contatos 
    ADD CONSTRAINT fk_contatos_pessoa_cpf FOREIGN KEY (pessoa_cpf) REFERENCES pessoas(cpf) ON DELETE SET NULL,
    ADD CONSTRAINT fk_contatos_atendente FOREIGN KEY (atendente_id) REFERENCES pessoas(id) ON DELETE SET NULL;

-- ============================================================================
-- 3. TABELA PERFIS E PESSOA_PERFIS (10 Perfis com Níveis de Acesso 1 a 9)
-- RN-002: Perfis cumulativos - Uma pessoa pode ter múltiplos papéis
-- ============================================================================
CREATE TABLE IF NOT EXISTS perfis (
    id SERIAL PRIMARY KEY,
    codigo VARCHAR(30) UNIQUE NOT NULL,
    nivel_acesso INTEGER NOT NULL,
    descricao VARCHAR(100) NOT NULL
);

INSERT INTO perfis (codigo, nivel_acesso, descricao) VALUES
    ('DIRETOR', 9, 'Diretoria Executiva / Administrador Total'),
    ('ADMINISTRATIVO', 8, 'Gerente Financeiro e Contratos'),
    ('COORDENADOR', 7, 'Gerente Pedagógico (Turmas, Aulas e Planos)'),
    ('PROFESSOR', 5, 'Docente e Instrutor (Chamada e Planos)'),
    ('ATENDIMENTO', 3, 'Operacional Balcão e Cadastros Básicos'),
    ('FUNCIONARIO', 2, 'Suporte Operacional Geral'),
    ('CLIENTE', 1, 'Titular Contratante / Pagador'),
    ('RESPONSAVEL', 1, 'Responsável Legal do Aluno'),
    ('ALUNO', 1, 'Estudante Matriculado'),
    ('VISITANTE', 1, 'Convidado / Acesso Acompanhado')
ON CONFLICT (codigo) DO NOTHING;

CREATE TABLE IF NOT EXISTS pessoa_perfis (
    pessoa_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE CASCADE,
    perfil_codigo VARCHAR(30) REFERENCES perfis(codigo) ON DELETE RESTRICT,
    data_vinculo TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (pessoa_cpf, perfil_codigo)
);

-- ============================================================================
-- 4. TABELA PLANOS DE AULA (Biblioteca Pedagógica com Workflow de Aprovação)
-- RN-005 / RN-PLAN-001: Criado por Professor, Aprovado por Coordenador
-- ============================================================================
CREATE TABLE IF NOT EXISTS planos_de_aula (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    nivel VARCHAR(50) NOT NULL,
    conteudo TEXT NOT NULL,
    objetivos TEXT NOT NULL,
    exercicios TEXT NOT NULL,
    musicas TEXT,
    duracao_minutos INTEGER DEFAULT 60 NOT NULL,
    professor_autor_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE RESTRICT,
    status VARCHAR(30) DEFAULT 'pendente_aprovacao' NOT NULL CHECK (status IN ('pendente_aprovacao', 'aprovado', 'rejeitado')),
    coordenador_aprovador_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE SET NULL,
    motivo_rejeicao TEXT,
    data_criacao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    data_aprovacao TIMESTAMP WITH TIME ZONE,
    versao INTEGER DEFAULT 1 NOT NULL
);

-- ============================================================================
-- 5. TABELAS TURMAS E VÍNCULOS (Gestão de Turmas, Horários e Salas)
-- RN-TURM-001 / RF-TURM-002: 1+ Professor Titular + 1+ Aluno
-- ============================================================================
CREATE TABLE IF NOT EXISTS turmas (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) UNIQUE NOT NULL,
    nivel VARCHAR(50) NOT NULL CHECK (nivel IN ('Iniciante', 'Intermediário', 'Avançado', 'Infantil', 'Adulto', 'Melhor Idade')),
    periodo VARCHAR(20) NOT NULL CHECK (periodo IN ('Manhã', 'Tarde', 'Noite')),
    data_inicio DATE NOT NULL,
    data_fim DATE,
    capacidade_maxima INTEGER DEFAULT 20 NOT NULL,
    status VARCHAR(20) DEFAULT 'ativa' NOT NULL CHECK (status IN ('ativa', 'pausada', 'concluida', 'cancelada')),
    observacoes TEXT,
    coordenador_criador_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE RESTRICT,
    data_criacao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS turma_horarios (
    id SERIAL PRIMARY KEY,
    turma_id INTEGER REFERENCES turmas(id) ON DELETE CASCADE,
    dia_semana VARCHAR(10) NOT NULL CHECK (dia_semana IN ('Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab')),
    hora_inicio TIME NOT NULL,
    hora_fim TIME NOT NULL,
    sala VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS turma_professores (
    turma_id INTEGER REFERENCES turmas(id) ON DELETE CASCADE,
    professor_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE RESTRICT,
    tipo VARCHAR(20) DEFAULT 'titular' NOT NULL CHECK (tipo IN ('titular', 'auxiliar')),
    PRIMARY KEY (turma_id, professor_cpf)
);

CREATE TABLE IF NOT EXISTS turma_alunos (
    turma_id INTEGER REFERENCES turmas(id) ON DELETE CASCADE,
    aluno_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE RESTRICT,
    data_matricula DATE DEFAULT CURRENT_DATE NOT NULL,
    status_contrato VARCHAR(20) DEFAULT 'ativo' NOT NULL CHECK (status_contrato IN ('ativo', 'vencendo', 'vencido')),
    PRIMARY KEY (turma_id, aluno_cpf)
);

-- ============================================================================
-- 6. TABELAS AULAS E REGISTROS DE CHAMADA (Chamada Digital, Uniforme e Notas)
-- RN-004: Presença e Uniforme OBRIGATÓRIOS. Comportamento 1-5 opcional.
-- ============================================================================
CREATE TABLE IF NOT EXISTS aulas (
    id SERIAL PRIMARY KEY,
    turma_id INTEGER REFERENCES turmas(id) ON DELETE CASCADE,
    plano_de_aula_id INTEGER REFERENCES planos_de_aula(id) ON DELETE RESTRICT,
    professor_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE RESTRICT,
    data_hora TIMESTAMP WITH TIME ZONE NOT NULL,
    sala VARCHAR(50) NOT NULL,
    status_finalizacao VARCHAR(20) DEFAULT 'pendente' NOT NULL CHECK (status_finalizacao IN ('pendente', 'concluido', 'timeout')),
    evento_permite_agendamento BOOLEAN DEFAULT TRUE NOT NULL,
    numero_de_pessoas INTEGER DEFAULT 0 NOT NULL,
    sha256_unico VARCHAR(64) NOT NULL, -- SHA256 criptográfico para imutabilidade
    timeout_expiracao TIMESTAMP WITH TIME ZONE NOT NULL, -- +12 horas (43200s)
    pendente_revisao BOOLEAN DEFAULT FALSE,
    classificacao_aula VARCHAR(20) CHECK (classificacao_aula IN ('sucesso', 'atencao', 'agenda')),
    data_conclusao TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS aula_registros_alunos (
    id SERIAL PRIMARY KEY,
    aula_id INTEGER REFERENCES aulas(id) ON DELETE CASCADE,
    aluno_cpf VARCHAR(14) REFERENCES pessoas(cpf) ON DELETE RESTRICT,
    presenca BOOLEAN NOT NULL,
    uniforme_completo BOOLEAN NOT NULL,
    uniforme_comentario VARCHAR(200),
    comportamento_estrelas INTEGER DEFAULT 0 CHECK (comportamento_estrelas BETWEEN 0 AND 5),
    relato_tipo VARCHAR(20) CHECK (relato_tipo IN ('sucesso', 'atencao', 'agenda')),
    relato_aspecto_tecnico VARCHAR(100),
    relato_aspecto_comportamental VARCHAR(100),
    relato_comentario TEXT,
    data_registro TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    UNIQUE (aula_id, aluno_cpf)
);

-- ============================================================================
-- 7. TABELA DE AUDITORIA SHA-256 (Append-Only / Compliance Jurídico)
-- RN-006: Nunca deleta, histórico imutável
-- ============================================================================
CREATE TABLE IF NOT EXISTS auditoria_logs (
    id SERIAL PRIMARY KEY,
    sha256 VARCHAR(64) NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    tipo_alteracao VARCHAR(100) NOT NULL,
    usuario_cpf VARCHAR(14),
    evento_tipo VARCHAR(50) NOT NULL,
    detalhes TEXT NOT NULL
);

-- Regra/Trigger para impedir DELETE e UPDATE na auditoria (Append-Only garantido no Postgres)
CREATE OR REPLACE FUNCTION impedir_modificacao_auditoria() 
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Operação proibida: Tabela auditoria_logs é Append-Only e não permite DELETE ou UPDATE.';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_proteger_auditoria
BEFORE UPDATE OR DELETE ON auditoria_logs
FOR EACH ROW EXECUTE FUNCTION impedir_modificacao_auditoria();
`;

export const POSTGRESQL_SAMPLE_QUERIES = [
  {
    title: "1. Busca Rápida de Pessoa com LIKE (CA-02)",
    description: "Pesquisa por nome parcial, telefone ou email mascarando CPF nos resultados para privacidade.",
    sql: `SELECT 
    p.id,
    p.nome,
    CONCAT('***.', SUBSTRING(p.cpf FROM 5 FOR 7), '-**') AS cpf_mascarado,
    p.telefone,
    p.email,
    ARRAY_AGG(pp.perfil_codigo) AS perfis
FROM pessoas p
LEFT JOIN pessoa_perfis pp ON p.cpf = pp.pessoa_cpf
WHERE LOWER(p.nome) LIKE LOWER('%silva%')
   OR p.telefone LIKE '%9999%'
   OR LOWER(p.email) LIKE LOWER('%gmail%')
GROUP BY p.id, p.cpf, p.nome, p.telefone, p.email
LIMIT 20;`
  },
  {
    title: "2. Verificação de Conflitos de Sala e Professor (RF-CADT-002)",
    description: "Detecta se já existe outra turma na mesma sala ou mesmo professor no horário informado.",
    sql: `SELECT 
    t.id AS turma_id,
    t.nome AS turma_nome,
    th.dia_semana,
    th.hora_inicio,
    th.hora_fim,
    th.sala,
    p.nome AS professor_nome
FROM turma_horarios th
JOIN turmas t ON th.turma_id = t.id
JOIN turma_professores tp ON tp.turma_id = t.id
JOIN pessoas p ON p.cpf = tp.professor_cpf
WHERE t.status = 'ativa'
  AND th.dia_semana = 'Seg'
  AND th.sala = 'Sala 1'
  AND (th.hora_inicio, th.hora_fim) OVERLAPS (TIME '09:00', TIME '10:00');`
  },
  {
    title: "3. Estatísticas Rápidas de Turma em Tempo Real (TELA 3)",
    description: "Calcula ocupação %, total de aulas dadas, média de frequência, média de comportamento e % de uniformes completos.",
    sql: `SELECT 
    t.id,
    t.nome,
    COUNT(DISTINCT ta.aluno_cpf) AS alunos_matriculados,
    t.capacidade_maxima,
    ROUND((COUNT(DISTINCT ta.aluno_cpf)::numeric / t.capacidade_maxima) * 100, 1) AS ocupacao_pct,
    COUNT(DISTINCT a.id) FILTER (WHERE a.status_finalizacao = 'concluido') AS aulas_realizadas,
    ROUND(AVG(CASE WHEN ar.presenca THEN 1.0 ELSE 0.0 END) * 100, 1) AS frequencia_media_pct,
    ROUND(AVG(NULLIF(ar.comportamento_estrelas, 0)), 1) AS media_comportamento_estrelas,
    ROUND(AVG(CASE WHEN ar.uniforme_completo THEN 1.0 ELSE 0.0 END) * 100, 1) AS uniformes_completos_pct
FROM turmas t
LEFT JOIN turma_alunos ta ON ta.turma_id = t.id
LEFT JOIN aulas a ON a.turma_id = t.id
LEFT JOIN aula_registros_alunos ar ON ar.aula_id = a.id
WHERE t.id = 1
GROUP BY t.id, t.nome, t.capacidade_maxima;`
  },
  {
    title: "4. Auditoria SHA-256 e Verificação de Integridade",
    description: "Recupera os registros de auditoria em ordem cronológica reversa para rastreabilidade jurídica.",
    sql: `SELECT 
    id,
    sha256,
    timestamp,
    tipo_alteracao,
    usuario_cpf,
    evento_tipo,
    detalhes
FROM auditoria_logs
WHERE evento_tipo = 'Evento_Aula'
ORDER BY timestamp DESC
LIMIT 50;`
  }
];
