import { Video, Github, Sparkles, HelpCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white py-6 px-6 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-slate-900 p-2 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-2xl tracking-tight text-white">
                  Capiau-Talho <span className="text-amber-400 text-lg font-mono">v0.3 Hub</span>
                </h1>
                <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded font-mono border border-slate-700">
                  PESQUISA & ROADMAP
                </span>
              </div>
              <p className="text-slate-400 text-sm mt-0.5 max-w-xl">
                Interactive hub for next-gen video editing automation, APIs, SDKs, and Model Context Protocol (MCP) integrations.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 self-stretch md:self-auto justify-end">
          <a
            href="https://github.com/fernangcortes/capiau-talho-v03"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Github className="w-4 h-4 stroke-[1.5]" />
            <span>Repositório Original</span>
          </a>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-950 px-3 py-2 rounded-lg border border-slate-800">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse stroke-[1.5]" />
            <span className="font-mono">Gemini Grounded Active</span>
          </div>
        </div>
      </div>
    </header>
  );
}
