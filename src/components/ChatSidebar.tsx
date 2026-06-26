import React from "react";
import { 
  Plus, MessageSquare, Trash2, LogOut, LogIn, 
  Sparkles, ShieldCheck, Database, HelpCircle
} from "lucide-react";
import { Conversation } from "../types";
import { User } from "firebase/auth";

interface ChatSidebarProps {
  user: User | any | null;
  conversations: Conversation[];
  activeId: string | null;
  loading: boolean;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onLogin: () => void;
  onLogout: () => void;
  isSandbox: boolean;
}

export default function ChatSidebar({
  user,
  conversations,
  activeId,
  loading,
  onSelect,
  onCreate,
  onDelete,
  onLogin,
  onLogout,
  isSandbox
}: ChatSidebarProps) {
  return (
    <div className="w-80 bg-slate-950 border-r border-slate-900 flex flex-col h-full text-slate-200 shrink-0 select-none">
      {/* Brand / Title Header */}
      <div className="p-4 border-b border-slate-900 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/10">
            <Database className="w-4 h-4 text-slate-950 font-bold" />
          </div>
          <div>
            <h2 className="font-display font-bold text-sm text-white tracking-tight leading-none">
              Capiau-Talho Hub
            </h2>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5 leading-none">
              AI RESEARCH PORTAL
            </p>
          </div>
        </div>
      </div>

      {/* Profile / Auth Status Block at top for high visibility */}
      <div className="p-3 border-b border-slate-900 bg-slate-900/30">
        {user ? (
          <div className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80">
            <div className="flex items-center gap-2.5 overflow-hidden">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt={user.displayName || "Avatar"} 
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full border border-amber-500/30 shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-amber-400 font-bold text-sm border border-slate-700 shrink-0">
                  {user.displayName ? user.displayName.charAt(0).toUpperCase() : "U"}
                </div>
              )}
              <div className="text-left overflow-hidden">
                <p className="text-xs font-semibold text-white truncate leading-tight">
                  {user.displayName || "Pesquisador"}
                </p>
                <div className="flex items-center gap-1 text-[9px] text-emerald-400 font-mono leading-none mt-0.5">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  <span>CONECTADO</span>
                </div>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
              title="Sair da Conta"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800/50 text-center space-y-2">
            <p className="text-[11px] text-slate-400 leading-normal">
              Histórico inativo. Acesse para salvar suas pesquisas e links permanentemente.
            </p>
            <button
              onClick={onLogin}
              className="w-full py-1.5 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Conectar com Google</span>
            </button>
          </div>
        )}
      </div>

      {/* Actions: Nova Conversa Button */}
      <div className="p-3">
        <button
          onClick={onCreate}
          className="w-full py-2.5 px-4 rounded-xl border border-dashed border-slate-800 hover:border-amber-500/40 bg-slate-900/10 hover:bg-slate-900/40 text-slate-300 hover:text-amber-400 text-xs font-medium transition-all flex items-center justify-center gap-2 cursor-pointer group"
        >
          <Plus className="w-4 h-4 group-hover:scale-110 transition-transform text-amber-500" />
          <span>Nova Conversa de Pesquisa</span>
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1 scrollbar-thin scrollbar-thumb-slate-800">
        <div className="px-2 pb-1.5">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider">
            {isSandbox ? "Sandbox (Memória Local)" : "Histórico de Pesquisas"}
          </span>
        </div>

        {loading ? (
          <div className="py-8 text-center text-xs text-slate-500 font-mono">
            Carregando conversas...
          </div>
        ) : conversations.length === 0 ? (
          <div className="py-12 px-4 text-center">
            <MessageSquare className="w-8 h-8 text-slate-800 mx-auto mb-2" />
            <p className="text-xs text-slate-500">Nenhuma conversa ativa.</p>
            <p className="text-[10px] text-slate-600 mt-1">Crie uma nova pesquisa acima.</p>
          </div>
        ) : (
          conversations.map((conv) => {
            const isActive = conv.id === activeId;
            return (
              <div
                key={conv.id}
                onClick={() => onSelect(conv.id)}
                className={`group flex items-center justify-between p-2.5 rounded-xl text-xs transition-all cursor-pointer border ${
                  isActive
                    ? "bg-amber-500/10 text-white border-amber-500/30 font-medium"
                    : "text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/60"
                }`}
              >
                <div className="flex items-center gap-2.5 overflow-hidden pr-2">
                  <MessageSquare className={`w-4 h-4 shrink-0 ${isActive ? "text-amber-400" : "text-slate-600"}`} />
                  <span className="truncate leading-normal">
                    {conv.title || "Conversa sem título"}
                  </span>
                </div>
                
                {/* Delete button, only on hover */}
                <button
                  onClick={(e) => onDelete(conv.id, e)}
                  className="p-1 hover:bg-slate-800 rounded text-slate-600 hover:text-rose-400 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                  title="Apagar Pesquisa"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Tech Footer Info */}
      <div className="p-3 border-t border-slate-900 bg-slate-950 text-center">
        <div className="flex items-center justify-center gap-1 text-[10px] text-slate-600 font-mono">
          <span>Search Grounding Ativo</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
