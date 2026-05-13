// @ts-ignore
import { registerLanguage } from "@paperclipai/plugin-sdk/i18n";

const ptBrTranslations = {
  "sidebar": {
    "search": "Buscar",
    "newIssue": "Nova Tarefa",
    "dashboard": "Painel",
    "inbox": "Caixa de Entrada",
    "work": "Trabalho",
    "issues": "Tarefas",
    "routines": "Rotinas",
    "goals": "Metas",
    "workspaces": "Espaços de Trabalho",
    "projects": "Projetos",
    "agents": "Agentes",
    "company": "Empresa",
    "org": "Organização",
    "skills": "Habilidades",
    "costs": "Custos",
    "activity": "Atividade",
    "settings": "Configurações"
  },
  "common": {
    "loading": "Carregando...",
    "save": "Salvar",
    "cancel": "Cancelar",
    "delete": "Excluir",
    "edit": "Editar",
    "create": "Criar",
    "close": "Fechar",
    "confirm": "Confirmar",
    "back": "Voltar",
    "next": "Próximo",
    "yes": "Sim",
    "no": "Não",
    "search": "Buscar",
    "noResults": "Nenhum resultado encontrado",
    "error": "Algo deu errado",
    "retry": "Tentar novamente",
    "copyToClipboard": "Copiar para área de transferência",
    "copied": "Copiado!",
    "selectAll": "Selecionar tudo",
    "deselectAll": "Desmarcar tudo",
    "language": "Idioma"
  },
  "auth": {
    "signIn": "Entrar",
    "signOut": "Sair",
    "signUp": "Cadastrar",
    "forgotPassword": "Esqueceu a senha?",
    "email": "E-mail",
    "password": "Senha"
  },
  "onboarding": {
    "createFirstCompany": "Crie sua primeira empresa",
    "createAnotherCompany": "Crie outra empresa",
    "getStarted": "Comece criando uma empresa.",
    "addAgent": "Adicionar Agente",
    "startOnboarding": "Iniciar Integração",
    "newCompany": "Nova Empresa",
    "addAnotherAgent": "Adicionar outro agente à {{companyName}}",
    "runOnboardingAgent": "Execute a integração novamente para adicionar um agente e uma tarefa inicial para esta empresa.",
    "runOnboardingCompany": "Execute a integração novamente para criar outra empresa e semear seu primeiro agente.",
    "getStartedAgent": "Comece criando uma empresa e seu primeiro agente."
  },
  "agents": {
    "title": "Agentes",
    "all": "Todos",
    "active": "Ativo",
    "paused": "Pausado",
    "error": "Erro",
    "newAgent": "Novo Agente",
    "configuration": "Configuração",
    "runs": "Execuções",
    "instructions": "Instruções",
    "approvalMode": "Modo de Aprovação",
    "sandbox": "Sandbox",
    "bypassSandbox": "Ignorar sandbox perigosamente",
    "model": "Modelo",
    "status": "Status",
    "lastRun": "Última execução",
    "test": "Teste",
    "adapter": "Adaptador",
    "filters": "Filtros",
    "showTerminated": "Mostrar encerrados",
    "createFirstAgent": "Crie seu primeiro agente para começar.",
    "noAgentsMatch": "Nenhum agente corresponde ao filtro selecionado.",
    "noHierarchy": "Nenhuma hierarquia organizacional definida.",
    "selectCompany": "Selecione uma empresa para visualizar os agentes."
  },
  "issues": {
    "title": "Tarefas",
    "all": "Todas",
    "active": "Ativas",
    "backlog": "Backlog",
    "done": "Concluídas",
    "recent": "Recentes",
    "newIssue": "Nova Tarefa",
    "assignee": "Responsável",
    "priority": "Prioridade",
    "status": "Status",
    "description": "Descrição",
    "comments": "Comentários",
    "selectCompany": "Selecione uma empresa para visualizar as tarefas."
  },
  "projects": {
    "title": "Projetos",
    "overview": "Visão Geral",
    "configuration": "Configuração",
    "budget": "Orçamento"
  },
  "settings": {
    "title": "Configurações",
    "general": "Geral",
    "access": "Acesso",
    "invites": "Convites",
    "secrets": "Segredos",
    "environments": "Ambientes",
    "export": "Exportar",
    "import": "Importar",
    "profile": "Perfil",
    "heartbeats": "Batimentos",
    "experimental": "Experimental",
    "plugins": "Plugins",
    "adapters": "Adaptadores",
    "instance": "Configurações da Instância",
    "language": "Idioma",
    "theme": "Tema",
    "darkMode": "Modo Escuro",
    "lightMode": "Modo Claro",
    "systemMode": "Sistema"
  },
  "inbox": {
    "title": "Caixa de Entrada",
    "mine": "Minhas",
    "recent": "Recentes",
    "unread": "Não lidas",
    "all": "Todas",
    "requests": "Solicitações"
  },
  "costs": {
    "title": "Custos",
    "totalSpent": "Total Gasto",
    "budget": "Orçamento",
    "remaining": "Restante"
  },
  "approvals": {
    "title": "Aprovações",
    "pending": "Pendentes",
    "all": "Todas",
    "approve": "Aprovar",
    "reject": "Rejeitar"
  },
  "notFound": {
    "title": "Página não encontrada",
    "description": "A página que você está procurando não existe.",
    "goHome": "Ir para o início"
  },
  "issue": {
    "status": {
      "in_progress": "em andamento",
      "in_review": "em revisão",
      "done": "concluído",
      "blocked": "bloqueado",
      "cancelled": "cancelado"
    },
    "needsNextStep": "Esta tarefa ainda precisa de um próximo passo.",
    "needsNextStepDesc": "Uma execução terminou com sucesso, mas a tarefa ainda está aberta em 'em andamento' sem um responsável claro pela próxima ação.",
    "markDoneOrCancelled": "Marque como concluído ou cancelado.",
    "sendForReview": "Envie para revisão ou peça feedback.",
    "markBlocked": "Marque como bloqueado e atribua um responsável pelo bloqueio.",
    "delegateFollowUp": "Delegue o próximo trabalho ou coloque uma continuação na fila.",
    "correctiveWake": "Despertar corretivo na fila para"
  },
  "userProfile": {
    "allTimeTokens": "Tokens totais",
    "completed": "Concluídas",
    "openAssigned": "Atribuídas abertas",
    "sevenDayActions": "Ações (7 dias)",
    "spent": "gastos",
    "rate": "de taxa",
    "created": "criadas",
    "comments": "comentários",
    "done": "concluído",
    "touched": "Tocadas",
    "actions": "Ações",
    "tokens": "Tokens",
    "spend": "Gasto",
    "open": "Abertas",
    "recentTasks": "Tarefas recentes",
    "recentActivity": "Atividade recente",
    "noTasks": "Nenhuma tarefa tocada ainda.",
    "noActivity": "Nenhuma ação direta registrada ainda.",
    "agentAttribution": "Atribuição por agente",
    "providerMix": "Mix de provedores",
    "noUsage": "Nenhum uso de tokens vinculado a tarefas ainda.",
    "last14Days": "Últimos 14 dias",
    "tokensTotal": "tokens no total"
  },
  "workspaces": {
    "title": "Espaços de Trabalho",
    "noActivity": "Nenhuma atividade de espaço de trabalho ainda.",
    "count_one": "{{count}} espaço de trabalho",
    "count_other": "{{count}} espaços de trabalho"
  },
  "dashboard": {
    "welcomeTitle": "Bem-vindo ao Paperclip. Configure sua primeira empresa e agente para começar.",
    "getStarted": "Começar",
    "createOrSelect": "Crie ou selecione uma empresa para visualizar o painel.",
    "noAgents": "Você não tem agentes.",
    "createOne": "Crie um aqui",
    "activeIncidents_one": "{{count}} incidente de orçamento ativo",
    "activeIncidents_other": "{{count}} incidentes de orçamento ativos",
    "budgetStatus": "{{agents}} agentes pausados · {{projects}} projetos pausados · {{approvals}} aprovações pendentes",
    "openBudgets": "Abrir orçamentos",
    "agentsEnabled": "Agentes Ativados",
    "agentsStatus": "{{running}} rodando, {{paused}} pausados, {{error}} erros",
    "tasksInProgress": "Tarefas em Andamento",
    "tasksStatus": "{{open}} abertas, {{blocked}} bloqueadas",
    "monthSpend": "Gasto Mensal",
    "budgetUtilization": "{{percent}}% de {{budget}}",
    "unlimitedBudget": "Orçamento ilimitado",
    "pendingApprovals": "Aprovações Pendentes",
    "overridesAwaiting": "{{count}} aprovações aguardando revisão do conselho",
    "awaitingReview": "Aguardando revisão do conselho",
    "runActivity": "Atividade de Execução",
    "last14Days": "Últimos 14 dias",
    "issuesByPriority": "Tarefas por Prioridade",
    "issuesByStatus": "Tarefas por Status",
    "successRate": "Taxa de Sucesso",
    "recentActivity": "Atividade Recente",
    "recentTasks": "Tarefas Recentes",
    "noTasks": "Nenhuma tarefa ainda."
  }
};

// Register the language pack as soon as the module is loaded.
if (typeof registerLanguage === "function") {
  registerLanguage(
    { code: "pt-BR", label: "Português (Brasil)", flag: "🇧🇷" },
    ptBrTranslations
  );
}

// The component itself is a null-render provider.
export function TranslationProvider() {
  return null;
}
