import React from "react";
import { 
  LogIn, ShieldCheck, Database, ArrowRight, Sparkles, 
  Search, Link as LinkIcon 
} from "lucide-react";

interface ChatAuthPromptProps {
  onLogin: () => void;
  onSandbox: () => void;
}

export default function ChatAuthPrompt({ onLogin, onSandbox }: ChatAuthPromptProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto space-y-8 select-none">
      
      {/* Decorative Brand Frame */}
      <div className="relative">
        <div className="w-20 h-20 rounded-3xl bg-slate-950 border border-slate-800 flex items-center justify-center shadow-2xl shadow-black/50">
          <Database className="w-10 h-10 text-amber-500 stroke-[1.5]" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
        </div>
      </div>

      {/* Title block */}
      <div className="space-y-3">
        <h3 className="font-display font-extrabold text-lg text-white tracking-tight">
          Pesquisas Inteligentes Salvas
        </h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Conecte-se com segurança usando o Google para salvar seu histórico de chats, preservar fontes encontradas e acessar todas as conexões em múltiplos dispositivos.
        </p>
      </div>

      {/* Feature list */}
      <div className="w-full bg-slate-950/40 p-4 rounded-xl border border-slate-900 text-left space-y-3">
        <div className="flex gap-3">
          <div className="p-1 rounded bg-amber-500/10 border border-amber-500/20 shrink-0">
            <Database className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div>
            <h5 className="text-[11px] font-semibold text-slate-200">Banco de Dados Firestore Ativo</h5>
            <p className="text-[10px] text-slate-500 mt-0.5">Sua conta terá uma pasta dedicada e protegida na nuvem.</p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="p-1 rounded bg-blue-500/10 border border-blue-500/20 shrink-0">
            <Search className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div>
            <h5 className="text-[11px] font-semibold text-slate-200">Google Search Grounding Integrado</h5>
            <p className="text-[10px] text-slate-500 mt-0.5">Respostas com checagem de fatos e links reais da web.</p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="p-1 rounded bg-teal-500/10 border border-teal-500/20 shrink-0">
            <LinkIcon className="w-3.5 h-3.5 text-teal-400" />
          </div>
          <div>
            <h5 className="text-[11px] font-semibold text-slate-200">Resultados Focados em Links</h5>
            <p className="text-[10px] text-slate-500 mt-0.5">Toggle de busca rápida de links e documentação técnica oficial.</p>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="w-full space-y-3.5">
        <button
          onClick={onLogin}
          className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 group"
        >
          <LogIn className="w-4 h-4" />
          <span>Fazer Login com Google</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1 opacity-60 group-hover:translate-x-1 transition-transform" />
        </button>

        <button
          onClick={onSandbox}
          className="w-full py-2.5 px-4 rounded-xl border border-slate-800 hover:border-slate-700 hover:bg-slate-900/40 text-slate-400 hover:text-slate-200 text-xs font-medium transition-all cursor-pointer"
        >
          Experimentar sem Login (Modo Sandbox)
        </button>
      </div>

    </div>
  );
}
