# 🎬 Capiau-Talho Research Hub

> **Portal Interativo de Pesquisa e Automação para Pós-Produção de Vídeo**

O **Capiau-Talho Hub** é uma plataforma interativa voltada para a pesquisa, arquitetura e desenvolvimento da automação de *Rough Cuts* (cortes brutos ou "talhos") no fluxo de pós-produção audiovisual. Utilizando o padrão da indústria open-source **OpenTimelineIO (OTIO)**, o **MLT Multimedia Framework** e o **Model Context Protocol (MCP)**, o ecossistema do Capiau-Talho busca integrar inteligência artificial de ponta a softwares de edição consolidados como o **Kdenlive**.

---

## 🛠️ Recursos do Portal

O portal está estruturado em seis áreas interativas para consulta técnica e simulação de pipelines:

### 1. 📖 Visão Geral & OTIO
Apresentação do conceito central do **Capiau-Talho v03** e detalhamento do pipeline de automação atual (Captura e Análise de Áudio/Vídeo ➡️ Geração de Schema OTIO ➡️ Importação Nativa no Kdenlive). Inclui uma visualização prática do modelo de dados JSON do **OpenTimelineIO (ASWF)**.

### 2. 📊 Comparativo de Softwares
Uma matriz completa de suporte a scripts e integração com timelines nas principais ferramentas do mercado:
- **Kdenlive** (Suporte a OTIO nativo e manipulação de arquivos de projeto XML).
- **DaVinci Resolve** (Scripting em Python/LUA via APIs locais).
- **Adobe Premiere Pro** (Ecossistemas ExtendScript e UXP modernos).
- **Blender VSE** (Manipulação robusta de timeline usando a API Python nativa `bpy`).
- **Avid Media Composer** (Integrações com AAF e workflows corporativos).

### 3. 💻 Programação & MLT
Exploração do motor de baixo nível por trás do Kdenlive — o **MLT Framework** — e o utilitário de renderização por terminal `melt`. Esta seção contém receitas para automação de nós:
- **Detecção de Silêncio Avançada**: Remoção de silêncios baseada em cálculo de RMS.
- **Corte Baseado em Transcrição (Whisper)**: Edição orientada a texto via inteligência artificial.
- **Chaveamento Multicâmera Inteligente**: Análise automatizada de áudio/vídeo ativo para corte multicâmera.

### 4. 🧠 Fronteira IA & MCP
Desenho de arquitetura e documentação para a nova fronteira de agentes locais utilizando o **Model Context Protocol (MCP)**. Demonstra como orquestradores (como o *Palmier Desktop* ou *Hermes Agent*) podem expor recursos da máquina local diretamente para LLMs avançados (como o *NVIDIA Nemotron* ou *Google Gemma*) na nuvem, permitindo que a IA manipule a timeline de edição do usuário localmente.

### 5. 🕸️ Mapeador Sandbox
Ambiente sandbox interativo para planejar e desenhar pipelines de pós-produção customizados, conectando nós de entrada, processamento, geração de metadados e editores de vídeo de destino.

### 6. 💬 Pesquisador IA (Capiau-Talho AI Researcher)
Assistente de inteligência artificial embarcado baseado no **Gemini 3.5 Flash** com a ferramenta de **Google Search Grounding** ativada. Ele foi configurado especificamente para buscar e fornecer informações atualizadas, documentações oficiais e exemplos práticos de código em português brasileiro com links reais da internet sobre engenharia de pós-produção.

---

## ⚡ Desenvolvimento e Execução Local

### Pré-requisitos
- [Node.js](https://nodejs.org/) (Versão 18 ou superior recomendada)

### 1. Instalar as Dependências
Clone o repositório e instale as dependências necessárias do projeto:
```bash
npm install
```

### 2. Configurar Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto (use o `.env.example` como base) e insira sua chave da API do Gemini:
```env
GEMINI_API_KEY=sua_chave_aqui
```

### 3. Executar o Servidor de Desenvolvimento
Inicie o servidor local Express integrado ao Vite:
```bash
npm run dev
```

> [!TIP]
> **Alocação de Porta Inteligente:** O servidor de desenvolvimento foi configurado para verificar e alocar portas dinamicamente. Ele tenta por padrão a porta `3000` (IPv4, loopback IPv4 e loopback IPv6 `::1`). Caso a porta esteja em uso por outro projeto ou processo, ele avançará recursivamente (`3001`, `3002`, etc.) para garantir que o projeto inicie sem conflitos silently ou colisões no Windows.

### 4. Compilar para Produção
Para criar a build otimizada e o bundle do servidor Express compilado em Javascript puro:
```bash
npm run build
npm start
```

---

## 🛠️ Stack Tecnológica

O portal foi construído utilizando as seguintes tecnologias modernas:
- **Frontend**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS v4](https://tailwindcss.com/)
- **Animações**: [Motion](https://motion.dev/)
- **Iconografia**: [Lucide React](https://lucide.dev/)
- **Backend / API**: [Express](https://expressjs.com/), [tsx](https://github.com/privatenumber/tsx) para execução em tempo real de TS
- **Integração de IA**: [@google/genai SDK](https://github.com/google/generative-ai-js) com ferramentas de Grounding de Busca do Google
- **Bundler de Servidor**: [esbuild](https://esbuild.github.io/)

---

## 🎓 Referências de Engenharia

- [OpenTimelineIO - Academy Software Foundation (ASWF)](https://opentimelineio.org/)
- [MLT Multimedia Framework](https://www.mltframework.org/)
- [Model Context Protocol (MCP) Specification](https://modelcontextprotocol.io/)
- [Palmier Desktop (MCP Host)](https://www.palmier.io/)
