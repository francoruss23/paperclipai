# @paperclipai/plugin-i18n-pt-br

Pacote de idioma de Português do Brasil (pt-BR) para a interface de usuário do [Paperclip](https://github.com/paperclipai/paperclip).

Este plugin expande as capacidades de internacionalização (i18n) do Paperclip, injetando traduções para a interface gráfica, barras de navegação, painéis de controle, e detalhes de configurações.

## Instalação

Você pode instalar este pacote dentro da pasta do seu ambiente Paperclip:

```sh
npm install @paperclipai/plugin-i18n-pt-br
```
Ou usando `pnpm`:
```sh
pnpm add @paperclipai/plugin-i18n-pt-br
```

## Como funciona

O plugin utiliza a API global de registros do Paperclip para injetar um pacote de tradução (`ResourceBundle`) no momento em que a UI é inicializada pelo navegador:

```javascript
window.__paperclip_register_language?.("pt-br", dictionary);
```

As seguintes áreas principais do sistema estão cobertas pela tradução atual:

- **Autenticação & Onboarding** (Login, Criação de Contas, Tutoriais iniciais)
- **Painel de Controle (Dashboard)** (Métricas de uso, Gasto mensal, Agentes Ativos)
- **Barra Lateral (Sidebar)** (Navegação principal e links de apoio)
- **Tarefas (Issues) & Projetos** (Visualização, Empty States e Fluxos de Atividades)
- **Agentes (Agents)** (Status, Configurações de papel e Organogramas)
- **Perfil do Usuário** (Configurações pessoais, Estatísticas e Segurança)

## Configuração

Uma vez instalado, a interface do Paperclip deve detectar o pacote registrado (ou pode ser configurada na página de *Settings > Language* para forçar a visualização em Português).

## Construindo Localmente

Para desenvolver ou estender as traduções localmente:

1. Clone o repositório.
2. Instale as dependências:
   ```sh
   pnpm install
   ```
3. Compile o pacote usando o `esbuild`:
   ```sh
   pnpm run build
   ```

## Contribuindo

Se você encontrou algum termo sem tradução ou que poderia ser melhorado, sinta-se à vontade para enviar um Pull Request editando o dicionário localizado em `src/ui/index.ts`.
