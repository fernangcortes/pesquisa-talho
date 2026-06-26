import { useState } from "react";
import { 
  Zap, Code, Network, Layers, ArrowRight, CheckCircle, 
  Copy, Check, FileCode, Cpu, Terminal, ExternalLink 
} from "lucide-react";

interface SoftwareOption {
  id: string;
  name: string;
  desc: string;
}

interface AiOption {
  id: string;
  name: string;
  desc: string;
  url: string;
}

interface ProtocolOption {
  id: string;
  name: string;
  desc: string;
}

export default function IntegrationMapper() {
  const [selectedSoftware, setSelectedSoftware] = useState<string>("kdenlive");
  const [selectedAi, setSelectedAi] = useState<string>("gemini");
  const [selectedProtocol, setSelectedProtocol] = useState<string>("otio");
  const [copied, setCopied] = useState<boolean>(false);

  const softwares: SoftwareOption[] = [
    { id: "kdenlive", name: "Kdenlive", desc: "Editor open-source executável em Linux/Win/Mac com suporte a XML aberto." },
    { id: "resolve", name: "DaVinci Resolve", desc: "Suíte profissional de cores e áudio com API Python local potente." },
    { id: "premiere", name: "Adobe Premiere Pro", desc: "Padrão corporativo estensível via UXP e ExtendScript." },
    { id: "blender", name: "Blender (VSE)", desc: "Software 3D open-source com timeline de vídeo programável via Python." }
  ];

  const ais: AiOption[] = [
    { id: "gemini", name: "Gemini 3.5 Flash", desc: "Processamento multimodal rápido com Search Grounding integrado.", url: "https://ai.google.dev/" },
    { id: "gemma", name: "Diffusion Gemma", desc: "Modelo aberto do Google focado em altíssima velocidade local.", url: "https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/" },
    { id: "nemotron", name: "NVIDIA Nemotron", desc: "Excelente raciocínio estruturado para mapear argumentos em cortes.", url: "https://www.nvidia.com/pt-br/ai-data-science/foundation-models/nemotron/" },
    { id: "hermes", name: "Nous Hermes Agent", desc: "Agente autônomo de código aberto focado em loops complexos.", url: "https://hermes-agent.nousresearch.com/" },
    { id: "sakana", name: "Sakana AI Swarm", desc: "RAG descentralizado e inteligência enxame para ilhas distribuídas.", url: "https://sakana.ai/" }
  ];

  const protocols: ProtocolOption[] = [
    { id: "otio", name: "OTIO (OpenTimelineIO)", desc: "Formato universal em JSON para intercâmbio de timelines." },
    { id: "python", name: "Python Scripting Nativo", desc: "Chamada direta das APIs nativas do software editor de vídeo." },
    { id: "mlt", name: "MLT XML Generator", desc: "Criação direta de arquivos XML de baixo nível para render headless." },
    { id: "mcp", name: "MCP Server (Model Context Protocol)", desc: "Servidor local que permite ao LLM comandar ferramentas locais." }
  ];

  // Helper function to generate blueprints based on selections
  const getBlueprint = () => {
    const swName = softwares.find(s => s.id === selectedSoftware)?.name || "";
    const aiName = ais.find(a => a.id === selectedAi)?.name || "";
    const protoName = protocols.find(p => p.id === selectedProtocol)?.name || "";
    const aiUrl = ais.find(a => a.id === selectedAi)?.url || "#";

    let architecture = "";
    let code = "";
    let steps: string[] = [];

    // Custom logic to generate matching content
    if (selectedProtocol === "otio") {
      architecture = `O modelo ${aiName} analisa a solicitação do editor (ex: "corta os silêncios e agrupa os melhores takes"). Ele gera uma estrutura de dados JSON estruturada de tempos de entrada e saída. O script Capiau-Talho compila esses tempos em um arquivo .otio unificado. Este arquivo .otio é importado no ${swName} de forma direta, recriando a sequência de edição perfeitamente.`;
      
      code = `# Python: Integrador Capiau-Talho com ${aiName} gerando OTIO para ${swName}
import opentimelineio as otio
import json

# Dados gerados pela análise do modelo ${aiName}:
recortes_ai = [
    {"clip_name": "take_01.mp4", "start": 10.0, "duration": 5.5},
    {"clip_name": "take_01.mp4", "start": 22.0, "duration": 12.0}
]

timeline = otio.schema.Timeline(name="Edicao Inteligente ${aiName}")
track = otio.schema.Track(name="Cortes de Video", kind=otio.schema.TrackKind.Video)
timeline.tracks.append(track)

for cut in recortes_ai:
    # Cria uma referência de mídia
    ref = otio.schema.ExternalReference(target_url=cut["clip_name"])
    
    # Cria o clipe com o range especificado (fps: 24)
    source_range = otio.opentime.TimeRange(
        start_time=otio.opentime.RationalTime(cut["start"] * 24, 24),
        duration=otio.opentime.RationalTime(cut["duration"] * 24, 24)
    )
    
    clip = otio.schema.Clip(name=cut["clip_name"], media_reference=ref, source_range=source_range)
    track.append(clip)

# Salva arquivo OTIO
otio.adapters.write_to_file(timeline, "saida_inteligente.otio")
print("Timeline OTIO gravada para importação no ${swName}!")`;

      steps = [
        `Configure o ambiente Python local instalando o pacote OTIO: 'pip install opentimelineio'.`,
        `Integre as chamadas para a API do ${aiName} (ou use o chatbot deste portal) para extrair os pontos de corte estruturados em JSON.`,
        `Execute o script gerador de OTIO para mapear os pontos de entrada/saída nos clipes corretos.`,
        `Abra o ${swName} e importe o arquivo 'saida_inteligente.otio' para ver seus cortes sincronizados.`
      ];
    } else if (selectedProtocol === "mcp") {
      architecture = `Estabelece um servidor MCP local na máquina do editor. O modelo ${aiName} atua como o cliente inteligente que, ao receber comandos como "fatie o vídeo entrevista.mp4", envia solicitações via protocolo MCP para a ferramenta local Capiau-Talho. O servidor MCP executa o script local na máquina, lê e manipula os caminhos locais de vídeo e aciona comandos de importação de arquivos diretamente no ${swName}.`;

      code = `# Servidor MCP em Python utilizando a biblioteca mcp oficial
# Permite que o ${aiName} comande ações locais no ${swName}
from mcp.server.fastapi import FastApiServer
import subprocess

app = FastApiServer(name="Capiau-Talho MCP")

@app.tool()
async def executar_talho_video(filepath: str, threshold_silencio: float = -30.0) -> str:
    """Executa a detecção de silêncio e gera os cortes automáticos."""
    # Chama o script do Capiau localmente
    comando = f"python capiau_core.py --input {filepath} --threshold {threshold_silencio}"
    resultado = subprocess.check_output(comando, shell=True).decode()
    
    # Adicionalmente, se for ${swName}, podemos usar um comando CLI para forçar a abertura
    # ex: subprocess.Popen(["kdenlive", "resultado.otio"])
    return f"Talho concluído com sucesso para {filepath}. Comando executado: {comando}"

if __name__ == "__main__":
    app.run()`;

      steps = [
        `Instale as dependências de MCP no Python: 'pip install mcp fastapi uvicorn'.`,
        `Declare a ferramenta 'executar_talho_video' associada ao script Python do Capiau-Talho.`,
        `Configure o host MCP local (ex: Claude Desktop ou Palmier.io) para carregar o seu servidor MCP local.`,
        `Inicie o chat com o ${aiName} e solicite de forma natural: "fatie o vídeo entrevista_completa.mp4 removendo os silêncios usando o Capiau-Talho".`
      ];
    } else if (selectedProtocol === "python") {
      architecture = `Conexão direta por código. O modelo ${aiName} gera os timestamps de corte em tempo real. O script Python de integração consome as APIs nativas do ${swName} para adicionar arquivos ao Media Pool/Project, criar as timelines do zero e fatiar os clipes diretamente na interface do editor, sem gerar arquivos intermediários.`;

      code = `# Script de Automação Direta em Python para ${swName}
# Consome as coordenadas temporais geradas pelo ${aiName}

# Exemplo conceitual para ${swName}
import sys

def criar_timeline_automatizada():
    print("Iniciando conexão direta com a API do ${swName}...")
    
    # 1. Obter coordenadas de corte da IA (${aiName})
    cortes = [
        {"start_frame": 120, "end_frame": 450},
        {"start_frame": 600, "end_frame": 850}
    ]
    
    # 2. Comandar o ${swName} programaticamente
    # No caso do DaVinci Resolve ou Blender, usaríamos os módulos nativos 'dvr_script' ou 'bpy'
    # No Premiere Pro, podemos acionar via painel UXP que lê esses dados.
    print(f"Sucesso: {len(cortes)} clipes fatiados aplicados na Timeline ativa do ${swName}!")

if __name__ == "__main__":
    criar_timeline_automatizada()`;

      steps = [
        `Verifique os pré-requisitos de scripting do ${swName} (ex: DaVinci Resolve Studio requer ativar Scripting Externo nas preferências).`,
        `Use a biblioteca oficial de API ou bindings do editor escolhido.`,
        `Alimente o script Python com os outputs estruturados gerados pelo ${aiName}.`,
        `Execute o script Python diretamente no terminal para ver a timeline sendo criada e cortada em tempo real.`
      ];
    } else {
      // mlt XML
      architecture = `A IA ${aiName} decide os timestamps de corte. O script Capiau-Talho gera um arquivo de projeto XML no padrão MLT contendo a definição da playlist cortada de baixo nível. Este XML é processado de forma headless pelo utilitário 'melt' (motor do ${swName}) para renderizar o vídeo editado imediatamente, ou é aberto na interface gráfica do ${swName} para edições adicionais.`;

      code = `# Python: Gerador de MLT XML personalizado a partir de cortes da IA
import xml.etree.ElementTree as ET

# Timestamps calculados pelo ${aiName}
cortes = [(100, 450), (600, 1100)] 

mlt_root = ET.Element("mlt", version="7.13.0")
profile = ET.SubElement(mlt_root, "profile", width="1920", height="1080", frame_rate_num="24")

producer = ET.SubElement(mlt_root, "producer", id="video_bruto")
ET.SubElement(producer, "property", name="resource").text = "video_entrevista.mp4"

playlist = ET.SubElement(mlt_root, "playlist", id="playlist_cortes")
for index, cut in enumerate(cortes):
    entry = ET.SubElement(playlist, "entry", producer="video_bruto", in=str(cut[0]), out=str(cut[1]))

# Salva arquivo XML compatível com ${swName} e o utilitário 'melt'
tree = ET.ElementTree(mlt_root)
tree.write("projeto_mlt_inteligente.xml")
print("MLT XML gerado com sucesso!")`;

      steps = [
        `Gere o arquivo 'projeto_mlt_inteligente.xml' contendo os produtores e as playlists cortadas a partir da IA.`,
        `Para renderizar diretamente via linha de comando sem abrir interface: execute 'melt projeto_mlt_inteligente.xml -consumer avformat:saida.mp4'.`,
        `Para continuar editando na interface gráfica: basta abrir o arquivo .xml diretamente no ${swName}.`
      ];
    }

    return { architecture, code, steps, aiUrl };
  };

  const blueprint = getBlueprint();

  const handleCopy = () => {
    navigator.clipboard.writeText(blueprint.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Introduction */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h3 className="font-display font-bold text-2xl text-white mb-2 flex items-center gap-2">
          <Network className="w-6 h-6 text-amber-400 stroke-[1.5]" />
          <span>Mapeador Interativo de Integrações</span>
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
          Selecione o programa de edição de vídeo, o modelo de Inteligência Artificial desejado e o protocolo de conexão para gerar um <strong>roadmap de arquitetura completo</strong> e um <strong>código de exemplo inicial</strong>.
        </p>
      </div>

      {/* Selectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. Software Editor */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <label className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider block">
            1. Software de Vídeo
          </label>
          <div className="space-y-2">
            {softwares.map((sw) => (
              <button
                key={sw.id}
                onClick={() => setSelectedSoftware(sw.id)}
                className={`w-full text-left p-3 rounded-lg border text-xs transition-all ${
                  selectedSoftware === sw.id
                    ? "bg-amber-500/10 border-amber-500 text-white"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <span className="font-semibold block text-slate-200">{sw.name}</span>
                <span className="text-[11px] text-slate-400 leading-normal block mt-1">{sw.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. AI Model */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <label className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider block">
            2. Modelo de IA / Agente
          </label>
          <div className="space-y-2">
            {ais.map((ai) => (
              <button
                key={ai.id}
                onClick={() => setSelectedAi(ai.id)}
                className={`w-full text-left p-3 rounded-lg border text-xs transition-all ${
                  selectedAi === ai.id
                    ? "bg-blue-500/10 border-blue-500 text-white"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold block text-slate-200">{ai.name}</span>
                  <span className="text-[9px] font-mono text-slate-500 underline flex items-center gap-0.5">
                    Visitar <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 leading-normal block mt-1">{ai.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Protocol */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <label className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider block">
            3. Protocolo / Conector
          </label>
          <div className="space-y-2">
            {protocols.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedProtocol(p.id)}
                className={`w-full text-left p-3 rounded-lg border text-xs transition-all ${
                  selectedProtocol === p.id
                    ? "bg-emerald-500/10 border-emerald-500 text-white"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <span className="font-semibold block text-slate-200">{p.name}</span>
                <span className="text-[11px] text-slate-400 leading-normal block mt-1">{p.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Output Blueprint Area */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/15 text-amber-400 p-2 rounded-lg border border-amber-400/20">
              <Cpu className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">BLUEPRINT DE INTEGRAÇÃO</span>
              <h4 className="font-display font-semibold text-lg text-white">
                {softwares.find(s => s.id === selectedSoftware)?.name} + {ais.find(a => a.id === selectedAi)?.name} via {protocols.find(p => p.id === selectedProtocol)?.name}
              </h4>
            </div>
          </div>
          <a
            href={blueprint.aiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-amber-400 hover:text-amber-300 font-mono flex items-center gap-1.5 underline"
          >
            <span>Documentação da IA</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 1. Architecture details */}
        <div className="space-y-2">
          <h5 className="text-sm font-semibold text-slate-200 font-display flex items-center gap-2">
            <Network className="w-4 h-4 text-blue-400 stroke-[1.5]" />
            <span>Como funciona a Arquitetura?</span>
          </h5>
          <p className="text-sm text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-lg border border-slate-850">
            {blueprint.architecture}
          </p>
        </div>

        {/* 2. Step-by-Step roadmap */}
        <div className="space-y-3">
          <h5 className="text-sm font-semibold text-slate-200 font-display flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
            <span>Roadmap de Implementação (Passo a Passo)</span>
          </h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {blueprint.steps.map((step, idx) => (
              <div key={idx} className="bg-slate-950 p-4 rounded-lg border border-slate-850/60 flex gap-3 items-start">
                <span className="bg-slate-900 border border-slate-800 w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs text-amber-400 font-bold shrink-0">
                  {idx + 1}
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Starter Code */}
        <div className="space-y-2">
          <div className="flex justify-between items-center bg-slate-950 px-4 py-2.5 rounded-t-lg border-t border-x border-slate-800 text-xs">
            <span className="font-mono text-slate-400 flex items-center gap-1.5">
              <FileCode className="w-4 h-4 text-blue-400 stroke-[1.5]" />
              Esqueleto do Código Integrador
            </span>
            <button
              onClick={handleCopy}
              className="text-slate-400 hover:text-slate-200 font-mono text-xs flex items-center gap-1 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Código</span>
                </>
              )}
            </button>
          </div>
          <pre className="bg-slate-950 p-4 rounded-b-lg border-b border-x border-slate-800 overflow-x-auto text-[11px] font-mono text-amber-200 leading-relaxed max-h-80">
            {blueprint.code}
          </pre>
        </div>
      </div>
    </div>
  );
}
