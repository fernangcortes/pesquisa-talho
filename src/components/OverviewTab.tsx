import { BookOpen, HelpCircle, Code, ArrowRight, Video, Layers, Link as LinkIcon, RefreshCw } from "lucide-react";

export default function OverviewTab() {
  const pipelineSteps = [
    {
      title: "1. Captura & Análise",
      desc: "Arquivos de áudio ou vídeo brutos são processados por scripts locais para detecção de silêncio, transcrição ou classificação de cenas.",
      icon: Video,
      color: "border-blue-500 bg-blue-500/10 text-blue-400"
    },
    {
      title: "2. Geração do Schema",
      desc: "O algoritmo gera pontos de entrada (In) e saída (Out) e os empacota no formato universal OpenTimelineIO (OTIO).",
      icon: Code,
      color: "border-amber-500 bg-amber-500/10 text-amber-400"
    },
    {
      title: "3. Importação no Kdenlive",
      desc: "O arquivo .otio é importado diretamente no Kdenlive, recriando a timeline com todos os cortes sincronizados perfeitamente.",
      icon: Layers,
      color: "border-emerald-500 bg-emerald-500/10 text-emerald-400"
    }
  ];

  const otioCodeExample = `{
  "OTIO_SCHEMA": "Timeline.1",
  "name": "Corte Automático Capiau",
  "tracks": {
    "OTIO_SCHEMA": "Stack.1",
    "children": [
      {
        "OTIO_SCHEMA": "Track.1",
        "name": "Video Track",
        "kind": "Video",
        "children": [
          {
            "OTIO_SCHEMA": "Clip.1",
            "name": "Entrevista_Take1",
            "source_range": {
              "OTIO_SCHEMA": "TimeRange.1",
              "start_time": { "OTIO_SCHEMA": "RationalTime.1", "value": 0, "rate": 24 },
              "duration": { "OTIO_SCHEMA": "RationalTime.1", "value": 120, "rate": 24 }
            }
          }
        ]
      }
    ]
  }
}`;

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      {/* Introduction Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
          <BookOpen className="w-48 h-48" />
        </div>
        <div className="max-w-3xl">
          <span className="text-amber-400 text-xs font-mono font-semibold tracking-wider uppercase bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/25">
            CONCEITO CORE
          </span>
          <h2 className="font-display font-bold text-3xl text-white mt-4 mb-3">
            O que é o Capiau-Talho?
          </h2>
          <p className="text-slate-300 leading-relaxed text-base md:text-lg">
            O <a href="https://github.com/fernangcortes/capiau-talho-v03" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300 font-medium inline-flex items-center gap-1">Capiau-Talho v03 <LinkIcon className="w-3.5 h-3.5" /></a> é uma ferramenta em desenvolvimento voltada para a automação inteligente do processo de <strong>&quot;talho&quot;</strong> (rough cuts/cortes brutos) na pós-produção de vídeo. 
          </p>
          <p className="text-slate-400 leading-relaxed text-sm md:text-base mt-3">
            Em vez de gastar horas procurando silêncios, pausas ou cortando takes ruins manualmente, o Capiau-Talho processa a mídia localmente, gera as decisões de edição com base em algoritmos de áudio/imagem e as exporta para o formato profissional <a href="https://github.com/AcademySoftwareFoundation/OpenTimelineIO" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300">OpenTimelineIO (OTIO)</a>. Isso garante compatibilidade direta com editores como <a href="https://kdenlive.org" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline hover:text-emerald-300">Kdenlive</a>.
          </p>
        </div>
      </div>

      {/* Visual Pipeline */}
      <div>
        <h3 className="font-display font-semibold text-xl text-white mb-6 flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-amber-400 stroke-[1.5]" />
          <span>Pipeline de Automação Atual</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pipelineSteps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative flex flex-col justify-between">
                <div>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${step.color} mb-4`}>
                    <IconComp className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <h4 className="font-display font-semibold text-lg text-white mb-2">{step.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-slate-900 border border-slate-800 p-1 rounded-full text-slate-500">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* OTIO explanation & Code Block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-semibold uppercase">
              <Layers className="w-4 h-4 stroke-[1.5]" />
              <span>Por que usar OpenTimelineIO (OTIO)?</span>
            </div>
            <h3 className="font-display font-bold text-2xl text-white">
              O Padrão da Indústria do Cinema Open-Source
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Mantido pela <a href="https://landscape.aswf.io/" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300 font-medium">Academy Software Foundation (ASWF)</a>, o OTIO não guarda arquivos de vídeo reais, mas sim o modelo de dados de uma timeline (Clips, Transitions, Gaps, Tracks).
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Ele atua como uma ponte universal: em vez de programar um parser complexo para cada formato proprietário (como o XML do Premiere, o FCXML do Final Cut ou os bancos de dados do DaVinci), o Capiau-Talho gera apenas o arquivo <code>.otio</code>. Cada editor carrega e traduz esse modelo de forma nativa ou usando plugins.
            </p>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 space-y-2">
              <span className="text-slate-400 text-xs font-mono font-semibold block">VANTAGENS CHAVE:</span>
              <ul className="text-xs text-slate-400 space-y-1 list-disc pl-4 font-sans">
                <li>Totalmente baseado em JSON, legível por humanos e fácil de debugar</li>
                <li>Excelente suporte nativo em Python (<code>pip install opentimelineio</code>)</li>
                <li>Compatível com Kdenlive de forma nativa a partir das versões recentes</li>
                <li>Preserva metadados fundamentais (sincronia de áudio/vídeo, taxas de quadros)</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap gap-3">
            <a
              href="https://opentimelineio.readthedocs.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-mono font-medium underline"
            >
              Documentação Oficial OTIO <LinkIcon className="w-3.5 h-3.5" />
            </a>
            <span className="text-slate-700 font-mono text-xs">|</span>
            <a
              href="https://landscape.aswf.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-mono font-medium underline"
            >
              ASWF Landscape <LinkIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-xs font-mono font-semibold uppercase flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-blue-400" />
                Estrutura JSON OTIO Simplificada
              </span>
              <span className="text-slate-500 text-xs font-mono">v1.0 SCHEMA</span>
            </div>
            <p className="text-slate-400 text-xs">
              Este é o modelo de dados gerado por scripts como os do Capiau-Talho. Simples, padronizado e limpo.
            </p>
            <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 overflow-x-auto text-[11px] font-mono text-amber-200 leading-relaxed max-h-72">
              {otioCodeExample}
            </pre>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800">
            <p className="text-[11px] text-slate-500 font-mono">
              Nota: A taxa de quadros (rate, ex: 24) e os valores de corte (RationalTime) garantem a precisão de sub-frame (sample-accurate cut).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
