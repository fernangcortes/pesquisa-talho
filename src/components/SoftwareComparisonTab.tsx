import { useState } from "react";
import { 
  Table, Info, Check, X, ShieldAlert, Cpu, 
  ExternalLink, Code, Layers, FileJson, Sparkles 
} from "lucide-react";
import { SoftwareComparison } from "../types";

export default function SoftwareComparisonTab() {
  const [selectedId, setSelectedId] = useState<string>("kdenlive");

  const softwares: SoftwareComparison[] = [
    {
      id: "kdenlive",
      name: "Kdenlive",
      category: "Open-Source (ASWF / KDE)",
      scriptingSupport: "Python (via MLT/Python-bindings) & scripts de console",
      otioSupport: "Nativo (importa/exporta .otio nativamente)",
      easeOfIntegration: "Fácil",
      documentationUrl: "https://kdenlive.org/pt/support/documentation/",
      codeLanguage: "python",
      codeSample: `# Exemplo de carregamento de arquivo OTIO no Kdenlive via terminal
# Kdenlive aceita .otio diretamente no carregamento do projeto
kdenlive --insert my_timeline.otio
# Também podemos escrever um script em Python usando o MLT Framework diretamente:
import mlt
mlt.Factory.init()
profile = mlt.Profile()
playlist = mlt.Playlist(profile)
playlist.append_with_cuts("video.mp4", 100, 250) # In: 100, Out: 250
consumer = mlt.Consumer(profile, "avformat")
consumer.set("target", "render_corte.mp4")
consumer.connect(playlist)
consumer.start()`,
      details: [
        "Sendo de código aberto, permite interações diretas com o arquivo de projeto (.kdenlive), que é baseado em XML.",
        "Integração nativa de OTIO, o que permite importar cortes criados pelo Capiau-Talho instantaneamente.",
        "Pode ser executado via terminal, possibilitando pipelines headless de renderização automatizada no servidor."
      ]
    },
    {
      id: "davinci",
      name: "DaVinci Resolve",
      category: "Profissional / Proprietário (Blackmagic)",
      scriptingSupport: "Python 3 & LUA via API local e Console de Script",
      otioSupport: "Importa/Exporta nativamente via menu File > Import > Timeline",
      easeOfIntegration: "Médio",
      documentationUrl: "https://www.blackmagicdesign.com/pt/products/davinciresolve/",
      codeLanguage: "python",
      codeSample: `# Scripting API do DaVinci Resolve Studio
# Requer ativar 'External Scripting Using Local/Network' nas preferências
import DaVinciResolveScript as dvr_script

resolve = dvr_script.scriptapp("Resolve")
project_manager = resolve.GetProjectManager()
current_project = project_manager.GetCurrentProject()
media_pool = current_project.GetMediaPool()

# Importar o arquivo OTIO gerado pelo Capiau-Talho como Timeline
current_folder = media_pool.GetCurrentFolder()
timeline_otio_path = "/caminho/para/capiau_corte.otio"
imported_timeline = media_pool.ImportTimelineFromFile(timeline_otio_path)
print(f"Timeline carregada: {imported_timeline.GetName()}")`,
      details: [
        "A API de Scripting externa (External Connection) requer a versão paga 'Resolve Studio'. O console interno é liberado na versão gratuita.",
        "As APIs de Python são ricas, permitindo adicionar arquivos ao Media Pool, manipular timelines e configurar jobs de renderização automaticamente.",
        "Ótimo para interações via MCP ou servidores locais que desejam comandar a UI do DaVinci em tempo real."
      ]
    },
    {
      id: "premiere",
      name: "Adobe Premiere Pro",
      category: "Profissional / Proprietário (Adobe)",
      scriptingSupport: "ExtendScript (Legacy JS), CEP (HTML5 Panels) & UXP (Modern JS)",
      otioSupport: "Não nativo (Requer conversor OTIO -> Premiere XML)",
      easeOfIntegration: "Complexo",
      documentationUrl: "https://developer.adobe.com/premiere-pro/",
      codeLanguage: "javascript",
      codeSample: `// Scripting em Premiere Pro via UXP / ExtendScript
// É necessário exportar o corte do Capiau como FCP XML (compatível com Premiere)
// ou interagir com o UXP para carregar as mídias:
var project = app.project;
var mediaPath = "/caminho/para/video.mp4";
// Importa arquivo
project.importFiles([mediaPath], true, project.getInsertionBin(), false);

// Exemplo conceitual para ler sequência ativa via UXP
var activeSequence = project.activeSequence;
if (activeSequence) {
    var videoTracks = activeSequence.videoTracks;
    alert("Sequência ativa encontrada com " + videoTracks.numTracks + " faixas de vídeo!");
}`,
      details: [
        "A Adobe está transitando do antigo ExtendScript para a arquitetura UXP (Unified Extensibility Platform), usando Javascript moderno e APIs robustas.",
        "Como não há suporte nativo para OTIO, o pipeline deve converter o arquivo do Capiau para o formato FCP 7 XML (XML do Final Cut), que o Premiere importa com perfeição.",
        "UXP permite a criação de painéis interativos integrados diretamente no layout do editor, ideal para integrar com agentes de IA locais (como o chat)."
      ]
    },
    {
      id: "blender",
      name: "Blender (VSE)",
      category: "Open-Source (Blender Foundation)",
      scriptingSupport: "API Python Nativa e completa (módulo 'bpy')",
      otioSupport: "Via Addons de Comunidade (ou importação manual via Python)",
      easeOfIntegration: "Fácil",
      documentationUrl: "https://docs.blender.org/api/current/",
      codeLanguage: "python",
      codeSample: `# Script para fatiar clipes no Video Sequence Editor (VSE) do Blender
import bpy

# Garante que estamos na área do Sequenciador
bpy.context.area.type = 'SEQUENCE_EDITOR'
seq_editor = bpy.context.scene.sequence_editor

# Cria um strip de filme na timeline
movie_strip = seq_editor.sequences.new_movie(
    name="Capiau_Cut_01",
    filepath="/caminho/para/clip.mp4",
    channel=1,
    frame_start=1
)

# Definir os cortes programaticamente
movie_strip.frame_final_start = 100 # Frame In
movie_strip.frame_final_end = 350   # Frame Out
print("Corte aplicado via Python no Blender VSE!")`,
      details: [
        "A API Python do Blender é uma das mais poderosas do mundo, permitindo controle absoluto sobre a timeline de vídeo (VSE) de graça.",
        "Ideal para desenvolvedores que querem criar renderizações headless e renderizar efeitos de vídeo sem abrir a interface gráfica.",
        "Falta suporte nativo padrão ao OTIO, mas por ter Python embarcado, basta usar um script complementar que lê o JSON do OTIO e insere os strips na timeline."
      ]
    },
    {
      id: "avid",
      name: "Avid Media Composer",
      category: "Enterprise / Indústria Cinematográfica (Avid)",
      scriptingSupport: "AVX SDK (C++), AMT (Avid Media Toolkit) e APIs corporativas",
      otioSupport: "Via conversores OTIO -> AAF (Advanced Authoring Format)",
      easeOfIntegration: "Complexo",
      documentationUrl: "https://www.avid.com/products/media-composer/",
      codeLanguage: "python",
      codeSample: `# Como integrar o Capiau-Talho com o Avid Media Composer?
# O Avid utiliza o formato AAF. Podemos usar o opentimelineio para converter:
import opentimelineio as otio

# Lê o arquivo do Capiau-Talho
timeline = otio.adapters.read_from_file("capiau_corte.otio")

# Exporta diretamente para o formato AAF do Avid
# Nota: requer o plugin opentimelineio-aaf instalado (pip install opentimelineio-aaf)
otio.adapters.write_to_file(timeline, "corte_para_avid.aaf", adapter_name="aaf")
print("Arquivo .aaf gerado com sucesso! Pronto para arrastar para o Avid Media Composer.")`,
      details: [
        "Foco estrito em grandes emissoras e estúdios de cinema. O ecossistema de desenvolvimento é fechado e requer assinaturas SDK de alto nível.",
        "A integração mais comum é via arquivo de intercâmbio (AAF). O pacote oficial OTIO possui um adapter estável para exportar timelines em AAF.",
        "Altamente estável e seguro, mas zero propício para desenvolvimento ágil de scripts caseiros por editores independentes."
      ]
    }
  ];

  const currentSoft = softwares.find(s => s.id === selectedId) || softwares[0];

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Overview Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 overflow-hidden">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-5 h-5 text-amber-400 stroke-[1.5]" />
          <h3 className="font-display font-semibold text-lg text-white">Panorama de Integrações Básicas</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-3 px-4 font-display font-medium">Programa</th>
                <th className="py-3 px-4 font-display font-medium">API de Scripting</th>
                <th className="py-3 px-4 font-display font-medium">Suporte OTIO</th>
                <th className="py-3 px-4 font-display font-medium">Facilidade</th>
              </tr>
            </thead>
            <tbody>
              {softwares.map((s) => (
                <tr 
                  key={s.id} 
                  onClick={() => setSelectedId(s.id)}
                  className={`border-b border-slate-800/50 hover:bg-slate-800/30 cursor-pointer transition-colors ${selectedId === s.id ? "bg-slate-800/50" : ""}`}
                >
                  <td className="py-3 px-4 font-medium text-white">{s.name}</td>
                  <td className="py-3 px-4 text-slate-300 font-mono text-xs">{s.scriptingSupport}</td>
                  <td className="py-3 px-4 text-slate-300 text-xs">{s.otioSupport}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-mono font-medium ${
                      s.easeOfIntegration === "Fácil" ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" :
                      s.easeOfIntegration === "Médio" ? "bg-amber-500/15 text-amber-400 border border-amber-500/20" :
                      "bg-rose-500/15 text-rose-400 border border-rose-500/20"
                    }`}>
                      {s.easeOfIntegration}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Two-Column Detail/Code Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Selector */}
        <div className="lg:col-span-4 space-y-2">
          <h4 className="font-display font-semibold text-sm text-slate-400 uppercase tracking-wider mb-2">Detalhar Programa</h4>
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
            {softwares.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className={`flex-1 lg:flex-none text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between min-w-[140px] ${
                  selectedId === s.id 
                    ? "bg-slate-900 border-amber-500/50 text-white shadow-lg shadow-amber-500/5" 
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                <div>
                  <span className="font-display font-semibold block text-sm">{s.name}</span>
                  <span className="text-[11px] text-slate-500 truncate block lg:w-48">{s.category}</span>
                </div>
                {selectedId === s.id && <Sparkles className="w-4 h-4 text-amber-400 hidden lg:block" />}
              </button>
            ))}
          </div>

          <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-4 mt-6 text-xs text-slate-400 space-y-2">
            <div className="flex items-center gap-1.5 text-amber-400 font-semibold font-mono">
              <Info className="w-3.5 h-3.5" />
              <span>COMO DECIDIR?</span>
            </div>
            <p className="leading-relaxed">
              Para implementações rápidas com o Capiau-Talho, o <strong>Kdenlive</strong> é imbatível devido à sua gratuidade e formato de arquivo XML aberto e nativo ao OTIO. 
            </p>
            <p className="leading-relaxed">
              Se você precisa de pipelines comerciais e tratamento avançado de cores, invista no script de <strong>DaVinci Resolve</strong> utilizando o adaptador oficial do OTIO.
            </p>
          </div>
        </div>

        {/* Selected Details & Live Code Block */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-widest">{currentSoft.category}</span>
              <h3 className="font-display font-bold text-2xl text-white mt-1">{currentSoft.name}</h3>
            </div>
            <a
              href={currentSoft.documentationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 px-3.5 py-1.5 rounded-lg font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Documentação do Dev</span>
              <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" />
            </a>
          </div>

          {/* Quick analysis bulletins */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold font-display text-white">Análise de Possibilidade</h4>
            <ul className="space-y-2">
              {currentSoft.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <span className="mt-1 bg-amber-500/10 text-amber-400 p-0.5 rounded border border-amber-400/20">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Code block */}
          <div className="space-y-2">
            <div className="flex justify-between items-center bg-slate-950 px-4 py-2 rounded-t-lg border-t border-x border-slate-800 text-xs">
              <span className="font-mono text-slate-400 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-blue-400" />
                Script Inicial / Exemplo Integrador
              </span>
              <span className="text-slate-500 font-mono uppercase">{currentSoft.codeLanguage}</span>
            </div>
            <pre className="bg-slate-950 p-4 rounded-b-lg border-b border-x border-slate-800 overflow-x-auto text-[11px] font-mono text-amber-200 leading-relaxed max-h-80">
              {currentSoft.codeSample}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
