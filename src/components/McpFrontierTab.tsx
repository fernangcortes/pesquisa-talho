import { Cpu, Terminal, Sparkles, Link as LinkIcon, Network, Layers, Zap, Info, Share2 } from "lucide-react";

export default function McpFrontierTab() {
  const mcpServers = [
    {
      name: "Palmier Desktop",
      desc: "Um runtime de agente local (MCP Host) que roda na máquina do editor. Ele conecta modelos em nuvem a ferramentas do seu próprio computador, permitindo que a IA leia seus arquivos de vídeo brutos e execute scripts Python locais.",
      url: "https://www.palmier.io/",
      tag: "Recomendado"
    },
    {
      name: "OpenRouter MCP Server",
      desc: "A extensão oficial MCP do OpenRouter que expõe apis robustas de linguagem natural diretamente no protocolo MCP, facilitando a troca ágil de modelos de IA de acordo com a complexidade da tarefa de corte.",
      url: "https://openrouter.ai/",
      tag: "Agregador"
    },
    {
      name: "Capiau-Kdenlive MCP",
      desc: "Ideia conceitual de criar um servidor MCP em Python para o Capiau. O LLM pode diretamente chamar a função 'importar_otio()' ou 'aplicar_corte_silencio()' no Kdenlive do editor com um simples comando nativo.",
      url: "https://modelcontextprotocol.io/",
      tag: "Conceitual"
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Hero Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
          <Network className="w-48 h-48 text-amber-400" />
        </div>
        <span className="text-amber-400 text-xs font-mono font-semibold tracking-wider uppercase bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/25">
          O Futuro: Protocolo MCP & Agentes
        </span>
        <h2 className="font-display font-bold text-3xl text-white mt-4 mb-3">
          A Fronteira da Inteligência Artificial em Vídeo
        </h2>
        <p className="text-slate-300 leading-relaxed text-sm md:text-base max-w-3xl">
          Integrar o Capiau-Talho com OpenTimelineIO é o primeiro passo. O grande salto evolutivo está no uso de 
          <strong> Model Context Protocol (MCP)</strong> e agentes autônomos de IA que manipulam o editor de vídeo em tempo real por meio de comandos de linguagem natural.
        </p>
      </div>

      {/* Model Context Protocol (MCP) Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-amber-400 stroke-[1.5]" />
            <h3 className="font-display font-semibold text-lg text-white">O que é o Model Context Protocol?</h3>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            Lançado originalmente pela Anthropic e adotado pela comunidade open-source, o <strong>MCP</strong> é um padrão aberto que funciona como uma &quot;porta USB&quot; para conectar LLMs a fontes de dados e ferramentas locais.
          </p>
          
          {/* Visual ASCII Diagram */}
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-[10px] md:text-xs text-amber-400/90 leading-relaxed overflow-x-auto">
            <div className="text-center font-bold text-slate-500 mb-2">FLUXO DE EXECUÇÃO VIA MCP</div>
            {"[ Claude / Gemini (Nuvem) ]\n"}
            {"         │  (Comunica via MCP)\n"}
            {"         ▼\n"}
            {"[ Palmier / Claude Desktop (Local Host) ]\n"}
            {"         │  (Executa ferramenta local)\n"}
            {"         ▼\n"}
            {"[ Servidor MCP Capiau-Talho (Python) ] ◄──► [ Pasta de Mídia / Kdenlive ]\n"}
          </div>

          <p className="text-slate-400 text-sm leading-relaxed">
            Em vez de você ter que criar um chatbot customizado, o editor abre um host de MCP como o <a href="https://www.palmier.io/" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">Palmier</a>. A IA na nuvem ganha a capacidade de ler metadados de vídeo da sua máquina, rodar o Capiau-Talho localmente, gerar o <code>.otio</code> e inseri-lo no Kdenlive automaticamente.
          </p>
        </div>

        {/* MCP Implementations list */}
        <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
          <h4 className="font-display font-semibold text-sm text-slate-400 uppercase tracking-wider">Servidores MCP Relevantes</h4>
          <div className="space-y-4 flex-1">
            {mcpServers.map((server, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-display font-semibold text-sm text-white">{server.name}</span>
                  <span className="text-[9px] font-mono bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">
                    {server.tag}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{server.desc}</p>
                <a
                  href={server.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-mono font-medium underline"
                >
                  Conhecer projeto <LinkIcon className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agents & Advanced Models Grid (Bento Grid Style) */}
      <div>
        <h3 className="font-display font-semibold text-xl text-white mb-6 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-amber-400 stroke-[1.5]" />
          <span>Fronteiras Tecnológicas para Pesquisa</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Nous Research & Antigravity */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="bg-amber-500/10 text-amber-400 w-8 h-8 rounded-lg flex items-center justify-center border border-amber-500/20">
                <Zap className="w-4 h-4 stroke-[1.5]" />
              </div>
              <h4 className="font-display font-semibold text-lg text-white">Agentes & Orquestradores</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Projetos como o <a href="https://hermes-agent.nousresearch.com/" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300">Hermes Agent da Nous Research</a> e o <strong>Google Antigravity</strong> mostram o potencial de agentes em loops autônomos.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Eles podem rodar localmente no computador do editor, assistindo à timeline de vídeo, identificando erros de ritmo e re-executando scripts do Capiau-Talho para ajustar os cortes de forma autônoma.
              </p>
            </div>
            <div className="border-t border-slate-800 mt-4 pt-3">
              <a
                href="https://hermes-agent.nousresearch.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-amber-400 hover:text-amber-300 font-mono inline-flex items-center gap-1 underline"
              >
                Hermes Agent <LinkIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: NVIDIA & Google Gemma */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="bg-blue-500/10 text-blue-400 w-8 h-8 rounded-lg flex items-center justify-center border border-blue-500/20">
                <Terminal className="w-4 h-4 stroke-[1.5]" />
              </div>
              <h4 className="font-display font-semibold text-lg text-white">Modelos de Fundação Avançados</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                As novas famílias de modelos como <a href="https://www.nvidia.com/pt-br/ai-data-science/foundation-models/nemotron/" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300">NVIDIA Nemotron</a> oferecem capacidades incríveis de raciocínio lógico e estruturação de dados.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Enquanto o <a href="https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300">Diffusion Gemma da Google</a> acelera drasticamente a velocidade de geração local, ideal para rodar offline na máquina de ilhas de edição.
              </p>
            </div>
            <div className="border-t border-slate-800 mt-4 pt-3">
              <a
                href="https://www.nvidia.com/pt-br/ai-data-science/foundation-models/nemotron/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-amber-400 hover:text-amber-300 font-mono inline-flex items-center gap-1 underline"
              >
                NVIDIA Nemotron <LinkIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 3: Sakana AI & Decentralized RAG */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="bg-emerald-500/10 text-emerald-400 w-8 h-8 rounded-lg flex items-center justify-center border border-emerald-500/20">
                <Layers className="w-4 h-4 stroke-[1.5]" />
              </div>
              <h4 className="font-display font-semibold text-lg text-white">Sakana AI & RAG Descentralizado</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                A <a href="https://sakana.ai/" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300">Sakana AI</a> estuda inteligência enxame e fluxos descentralizados. No contexto de pós-produção, o RAG descentralizado permite otimizar fluxos de trabalho distribuídos.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Diferentes ilhas de edição sincronizam mídias locais e assets criativos via RAG descentralizado. A IA local do Capiau consulta este enxame de dados para sugerir transições, trilhas sonoras e imagens corretas.
              </p>
            </div>
            <div className="border-t border-slate-800 mt-4 pt-3">
              <a
                href="https://sakana.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-amber-400 hover:text-amber-300 font-mono inline-flex items-center gap-1 underline"
              >
                Sakana AI <LinkIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
