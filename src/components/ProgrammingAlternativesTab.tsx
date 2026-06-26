import { useState } from "react";
import { 
  Terminal, Code, Video, Sliders, Play, 
  Layers, ArrowRight, HelpCircle, Link as LinkIcon 
} from "lucide-react";

export default function ProgrammingAlternativesTab() {
  const [activeRecipe, setActiveRecipe] = useState<string>("silence");

  const mltXmlExample = `<!-- Exemplo de arquivo MLT XML gerado programaticamente -->
<mlt LC_NUMERIC="C" version="7.13.0" title="Corte Capiau-Talho">
  <profile id="hd_1080_24p" frame_rate_num="24" frame_rate_den="1" width="1920" height="1080" progressive="1" sample_aspect_num="1" sample_aspect_den="1" display_aspect_num="16" display_aspect_den="9" colorspace="709"/>
  
  <!-- Produtores (mídias de entrada) -->
  <producer id="clip_original" in="0" out="2400">
    <property name="resource">/midia/entrevista.mp4</property>
  </producer>
  
  <!-- Playlist com os cortes definidos -->
  <playlist id="playlist_cortada">
    <entry producer="clip_original" in="120" out="480"/> <!-- Corte 1 -->
    <entry producer="clip_original" in="600" out="900"/> <!-- Corte 2 -->
  </playlist>
  
  <!-- Trator de Saída -->
  <tractor id="saida">
    <multitrack>
      <track producers="playlist_cortada"/>
    </multitrack>
  </tractor>
</mlt>`;

  const nodeRecipes = [
    {
      id: "silence",
      name: "Detecção de Silêncio Avançada",
      desc: "Remove automaticamente trechos sem áudio acima de um threshold configurável. Ideal para podcasts e aulas gravadas.",
      pipeline: ["Leitura de Áudio (ffmpeg)", "Cálculo de RMS (Python/librosa)", "Geração de In/Out de Silêncio", "Geração de MLT XML / OTIO", "Render Headless via melt"]
    },
    {
      id: "whisper",
      name: "Corte Baseado em Transcrição (Linguagem Natural)",
      desc: "Transcreve o áudio do vídeo e permite cortar trechos selecionando palavras no texto. A IA traduz as palavras de volta para timestamps.",
      pipeline: ["Extração de Áudio", "Transcrição via OpenAI Whisper", "Busca Semântica de Palavras-Chave", "Mapeamento Word-to-Timestamp", "Exportação OTIO / Importação Kdenlive"]
    },
    {
      id: "multicam",
      name: "Chaveamento Multicâmera Inteligente",
      desc: "Analisa qual câmera está em foco (detecção de voz ou movimento) e chaveia automaticamente a timeline entre os ângulos.",
      pipeline: ["Análise de Volume das Faixas de Áudio", "Detecção de Rosto/Foco Ativo", "Decisão de Chaveamento (Algoritmo de Histerese)", "Geração de EDL / OTIO Multicam", "Importação no Kdenlive"]
    }
  ];

  const currentRecipe = nodeRecipes.find(r => r.id === activeRecipe) || nodeRecipes[0];

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Introduction */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative">
        <h3 className="font-display font-bold text-2xl text-white mb-2 flex items-center gap-2">
          <Terminal className="w-6 h-6 text-amber-400 stroke-[1.5]" />
          <span>Outras Possibilidades de Programação (Sem Focar em OTIO)</span>
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
          Embora o OTIO seja o padrão de intercâmbio ideal para interfaces gráficas, existem outras formas de programar e automatizar edições diretamente no motor de renderização. O principal motor por trás do Kdenlive é o <a href="https://www.mltframework.org/" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300">MLT Multimedia Framework</a>.
        </p>
      </div>

      {/* MLT Framework Details & Code */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* MLT Info Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-mono text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded border border-amber-400/20 uppercase font-semibold">
              BAIXO NÍVEL
            </span>
            <h3 className="font-display font-bold text-2xl text-white">
              MLT Framework & o utilitário &quot;melt&quot;
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              O Kdenlive funciona salvando um arquivo XML que descreve a timeline para o motor MLT. Nós podemos criar esses arquivos XML diretamente usando scripts Python ou Node.js, sem nunca abrir a interface gráfica do Kdenlive!
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Com o utilitário de terminal <code>melt</code>, você pode renderizar o projeto de vídeo de forma extremamente leve e rápida:
            </p>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 font-mono text-xs text-amber-300 space-y-1">
              <span className="text-slate-500 block"># Executa a renderização do XML gerado diretamente no terminal:</span>
              <span>$ melt projeto_capiau.xml -consumer avformat:corte_final.mp4 vcodec=libx264 acodec=aac</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Isso abre a possibilidade de criar servidores automáticos em nuvem que fatiam e renderizam cortes brutos de vídeos enviados por usuários em segundos.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-800">
            <a
              href="https://www.mltframework.org/docs/melt/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-mono font-medium underline"
            >
              Documentação do utilitário melt <LinkIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* MLT Code Block */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-slate-400 text-xs font-mono font-semibold uppercase block">
              Estrutura de um MLT XML de corte
            </span>
            <p className="text-slate-400 text-xs leading-relaxed">
              As tags <code>&lt;producer&gt;</code> mapeiam os arquivos brutos, e a <code>&lt;playlist&gt;</code> define a sequência exata de cortes (In/Out em frames).
            </p>
            <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 overflow-x-auto text-[10px] font-mono text-amber-200 leading-relaxed max-h-72">
              {mltXmlExample}
            </pre>
          </div>
        </div>
      </div>

      {/* Pre-defined Node Automation recipes */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-amber-400 stroke-[1.5]" />
          <h3 className="font-display font-semibold text-lg text-white">Receitas de Automação por Nós (Nodes)</h3>
        </div>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Para editores que não programam mas desejam pipelines rápidos, podemos estruturar o Capiau-Talho como um sistema modular de nós que conectam diferentes utilitários em sequência.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* List selectors */}
          <div className="lg:col-span-5 space-y-3">
            {nodeRecipes.map((recipe) => (
              <button
                key={recipe.id}
                onClick={() => setActiveRecipe(recipe.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  activeRecipe === recipe.id
                    ? "bg-slate-850 border-amber-500/50 text-white"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                <span className="font-display font-semibold block text-sm mb-1">{recipe.name}</span>
                <span className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{recipe.desc}</span>
              </button>
            ))}
          </div>

          {/* Flow visualizer */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
              Pipeline de Execução Sequencial
            </span>
            <div className="space-y-3">
              {currentRecipe.pipeline.map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="bg-slate-900 border border-slate-800 w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs text-amber-400 font-bold shrink-0">
                    {index + 1}
                  </div>
                  <div className="bg-slate-900 border border-slate-850 px-4 py-2 rounded-lg text-xs text-slate-300 font-medium flex-1">
                    {step}
                  </div>
                  {index < currentRecipe.pipeline.length - 1 && (
                    <div className="hidden lg:block text-slate-700">
                      {/* vertical or indicator - we can just let vertical gap handle or use simpler layouts */}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="border-t border-slate-850 pt-4 mt-2">
              <span className="text-slate-500 text-[11px] leading-relaxed block">
                * Qualquer um desses pipelines pode exportar para <code>.otio</code> para edição final com o Capiau-Talho no Kdenlive, ou renderizar diretamente via <code>melt</code> no servidor.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
