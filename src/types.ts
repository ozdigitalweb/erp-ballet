export type ProfileType = 
  | 'DIRETOR' 
  | 'ADMINISTRATIVO' 
  | 'COORDENADOR' 
  | 'PROFESSOR' 
  | 'ATENDIMENTO' 
  | 'FUNCIONARIO' 
  | 'CLIENTE' 
  | 'RESPONSAVEL' 
  | 'ALUNO' 
  | 'VISITANTE';

export interface ProfileInfo {
  id: string;
  name: ProfileType;
  level: number;
  label: string;
  description: string;
  limitations: string;
  allowedActions: string[];
}

export interface Pessoa {
  id: number;
  cpf: string;
  nome: string;
  primeiro_nome?: string;
  sobrenome?: string;
  email: string;
  telefone?: string;
  logradouro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
  pais?: string;
  nome_de_usuario?: string;
  hash_senha?: string;
  data_criacao: string;
  ultimo_acesso?: string;
  status: 'ativo' | 'inativo' | 'pendente_verificacao';
  data_nascimento?: string;
  genero?: string;
  foto_perfil?: string;
  perfis: ProfileType[];
  cliente_cpf?: string; // Para alunos
  responsavel_cpf?: string; // Para alunos
}

export interface Contato {
  id: number;
  nome: string;
  sobrenome?: string;
  apelido?: string;
  cpf?: string;
  telefone?: string;
  email?: string;
  pessoa_cpf?: string;
  data_criacao: string;
  data_atualizacao?: string;
  atendente_id?: number;
  atendente_nome?: string;
  observacoes?: string;
  origem: 'balcao' | 'telefone' | 'whatsapp' | 'site';
  status: 'novo' | 'contatado' | 'convertido' | 'perdido';
}

export interface PlanoDeAulaData {
  id: number;
  titulo: string;
  nivel: string;
  conteudo: string;
  objetivos: string;
  exercicios: string;
  musicas: string;
  duracao_minutos: number;
  professor_autor_id: number;
  professor_autor_nome: string;
  status: 'pendente_aprovacao' | 'aprovado' | 'rejeitado';
  motivo_rejeicao?: string;
  data_criacao: string;
  data_aprovacao?: string;
  versao: number;
}

export interface HorarioTurma {
  id: string;
  dias: ('Seg' | 'Ter' | 'Qua' | 'Qui' | 'Sex' | 'Sab')[];
  hora_inicio: string;
  hora_fim: string;
  sala: string;
}

export interface TurmaProfessorRef {
  pessoa_id: number;
  nome: string;
  cpf: string;
  email: string;
  telefone: string;
  tipo: 'titular' | 'auxiliar';
}

export interface TurmaAlunoRef {
  pessoa_id: number;
  nome: string;
  cpf: string;
  idade: number;
  cliente_nome: string;
  cliente_telefone: string;
  data_matricula: string;
  status_contrato: 'ativo' | 'vencendo' | 'vencido';
  frequencia_pct?: number;
  comportamento_media?: number;
}

export interface Turma {
  id: number;
  nome: string;
  nivel: 'Iniciante' | 'Intermediário' | 'Avançado' | 'Infantil' | 'Adulto' | 'Melhor Idade';
  periodo: 'Manhã' | 'Tarde' | 'Noite';
  data_inicio: string;
  data_fim?: string;
  capacidade_maxima: number;
  status: 'ativa' | 'pausada' | 'concluida' | 'cancelada';
  horarios: HorarioTurma[];
  professores: TurmaProfessorRef[];
  alunos: TurmaAlunoRef[];
  observacoes?: string;
}

export interface RegistroAlunoAula {
  aluno_id: number;
  aluno_nome: string;
  presenca: boolean;
  uniforme_completo: boolean;
  uniforme_comentario?: string;
  comportamento_estrelas: number; // 0 = Não avaliado, 1-5
  relato_tipo?: 'sucesso' | 'atencao' | 'agenda';
  relato_aspecto_tecnico?: string;
  relato_aspecto_comportamental?: string;
  relato_comentario?: string;
}

export interface AulaEvento {
  id: number;
  turma_id: number;
  turma_nome: string;
  plano_de_aula_id: number;
  plano_de_aula_titulo: string;
  professor_id: number;
  professor_nome: string;
  data_hora: string;
  sala: string;
  status_finalizacao: 'pendente' | 'concluido' | 'timeout';
  evento_permite_agendamento: boolean;
  numero_de_pessoas: number;
  sha256_unico: string;
  timeout_segundos_restantes: number;
  pendente_revisao?: boolean;
  registros: RegistroAlunoAula[];
  classificacao_aula?: 'sucesso' | 'atencao' | 'agenda';
  data_conclusao?: string;
}

export interface LogAuditoria {
  id: string;
  sha256: string;
  timestamp: string;
  tipo_alteracao: string;
  usuario: string;
  evento_tipo: 'Evento_Aula' | 'Evento_Espetaculo' | 'Turma' | 'Modelo';
  detalhes: string;
}

export interface NotificacaoSistema {
  id: string;
  timestamp: string;
  destinatario: string;
  tipo: 'alerta' | 'erro' | 'sucesso' | 'info';
  mensagem: string;
  lida: boolean;
}
