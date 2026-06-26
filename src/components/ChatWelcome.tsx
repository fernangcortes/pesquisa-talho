import React, { useState } from "react";
import { Sparkles, Terminal, Cpu, Flame, Compass, Loader2 } from "lucide-react";

interface ChatWelcomeProps {
  onSelectPrompt: (prompt: string) => void;
}

export default function ChatWelcome({ onSelectPrompt }: ChatWelcomeProps) {
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);

  const suggestedPrompts = [
    { 
      label: "Integração DaVinci Resolve & Python", 
      desc: "Como integrar com Capiau-Talho via Python",
      prompt: "Como posso integrar o DaVinci Resolve com o Capiau-Talho usando Python? Mostre exemplos reais de código e documentação." 
    },
    { 
      label: "Protocolo MCP & Palmier", 
      desc: "Uso do Model Context Protocol localmente",
      prompt: "O que é o Palmier MCP? Me explique detalhadamente como o Model Context Protocol conecta LLMs ao meu computador local para manipular mídias e mostre links." 
    },
    { 
      label: "NVIDIA Nemotron no Vídeo", 
      desc: "Cortes de timeline usando IA generativa",
      prompt: "Pesquise e explique como as últimas soluções de IA da NVIDIA (como o Nemotron) podem ser usadas para organizar timelines ou tomar decisões de corte." 
    },
    { 
      label: "Google Gemma & Diffusion Gemma", 
      desc: "Instalação local para aceleração de vídeo",
      prompt: "O que é o Google Diffusion Gemma? Como essa tecnologia agiliza o tempo de geração de prompts e como posso integrá-la localmente em pós-produção?" 
    }
  ];

  const handleSelect = (prompt: string, idx: number) => {
    setClickedIndex(idx);
    onSelectPrompt(prompt);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-2xl mx-auto space-y-6">
      {/* Visual Header */}
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto shadow-2xl shadow-amber-500/5">
          <Sparkles className="w-8 h-8 text-amber-400 stroke-[1.5] animate-pulse" />
        </div>
        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border border-slate-900" title="Grounding Ativo" />
      </div>

      <div className="space-y-2">
        <h3 className="font-display font-extrabold text-lg md:text-xl text-white tracking-tight">
          Capiau-Talho AI Researcher
        </h3>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed max-w-md">
          Pesquise APIs de vídeo, protocolos locais, pós-produção com agentes e automação com suporte do Google Search Grounding em tempo real.
        </p>
      </div>

      {/* Suggested prompts grid */}
      <div className="w-full space-y-2.5 pt-4">
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center justify-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-amber-500" />
          Sugestões de Pesquisa Inicial
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
          {suggestedPrompts.map((p, idx) => (
            <button
              key={idx}
              disabled={clickedIndex !== null}
              onClick={() => handleSelect(p.prompt, idx)}
              className="p-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-900 hover:border-amber-500/30 text-slate-300 hover:text-white transition-all cursor-pointer group text-xs flex flex-col gap-1 shadow-lg shadow-black/20 disabled:opacity-75 disabled:pointer-events-none relative overflow-hidden"
            >
              <span className="font-semibold text-amber-400 group-hover:text-amber-300 transition-colors flex items-center justify-between w-full">
                <span>{p.label}</span>
                {clickedIndex === idx && (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400 shrink-0" />
                )}
              </span>
              <span className="text-[10px] text-slate-500 leading-normal">
                {p.desc}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
