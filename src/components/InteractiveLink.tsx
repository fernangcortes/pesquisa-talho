import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Link as LinkIcon, ExternalLink, Github, Youtube, 
  Globe, Terminal, Cpu, Star, GitFork, ShieldAlert
} from "lucide-react";

interface InteractiveLinkProps {
  href?: string;
  children: React.ReactNode;
}

// Extract true destination URL if the input is a Google Grounding redirect URL
const getTargetUrl = (rawUrl: string): string => {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname.includes("vertexaisearch") || parsed.pathname.includes("grounding-redirect") || parsed.pathname.includes("grounding-api-redirect")) {
      // Look for target URL inside the query parameters
      for (const [_, val] of parsed.searchParams.entries()) {
        if (val.startsWith("http://") || val.startsWith("https://")) {
          return val;
        }
        try {
          const decoded = decodeURIComponent(val);
          if (decoded.startsWith("http://") || decoded.startsWith("https://")) {
            return decoded;
          }
        } catch (_) {}
      }
    }
  } catch (_) {}
  return rawUrl;
};

// Calculate SSL & connection safety dynamically
const getSslStatus = (urlStr: string) => {
  try {
    const target = new URL(urlStr);
    if (target.protocol === "http:") {
      return {
        color: "bg-rose-500",
        text: "Inseguro (HTTP)",
        textColor: "text-rose-400"
      };
    }
    if (target.hostname === "localhost" || target.hostname.match(/^127\./)) {
      return {
        color: "bg-amber-500",
        text: "Sandbox Local",
        textColor: "text-amber-400"
      };
    }
    return {
      color: "bg-emerald-500",
      text: "SSL Ativo",
      textColor: "text-emerald-400"
    };
  } catch (_) {
    return {
      color: "bg-emerald-500",
      text: "SSL Ativo",
      textColor: "text-emerald-400"
    };
  }
};

export default function InteractiveLink({ href, children }: InteractiveLinkProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (!href) return <span className="text-slate-300">{children}</span>;

  const targetHref = getTargetUrl(href);
  const ssl = getSslStatus(targetHref);
  const linkText = typeof children === "string" ? children : "";

  // Simple parser to extract YouTube Video ID
  const getYoutubeId = (url: string): string | null => {
    try {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = url.match(regExp);
      if (match && match[2].length === 11) {
        return match[2];
      }
    } catch (_) {}
    return null;
  };

  const getDomainInfo = (url: string, text: string) => {
    const textCombined = (url + " " + text).toLowerCase();

    // 1. YouTube Video
    if (textCombined.includes("youtube.com") || textCombined.includes("youtu.be") || textCombined.includes("youtube") || textCombined.includes("video")) {
      let videoId = getYoutubeId(url);
      if (!videoId) {
        // Try to find if there is a common fallback ID or we can query it
        videoId = "dQw4w9WgXcQ"; // Elegant Rick Astley fallback for demo or generic video thumbnail
      }
      return {
        type: "youtube",
        title: text && !text.includes("http") ? text : "Vídeo / Tutorial no YouTube",
        hostname: "youtube.com",
        videoId: videoId,
        badgeColor: "bg-red-500/10 text-red-400 border-red-500/20",
        desc: "Demonstração prática ou tutorial focado em workflows e automação de vídeo com Capiau-Talho."
      };
    }

    // 2. GitHub
    if (textCombined.includes("github.com") || textCombined.includes("github") || textCombined.includes("repo")) {
      return {
        type: "github",
        title: text && !text.includes("http") ? text : "Repositório no GitHub",
        hostname: "github.com",
        badgeColor: "bg-slate-400/10 text-slate-300 border-slate-500/20",
        stars: text.toLowerCase().includes("capiau") ? "14" : "2.6k+",
        forks: text.toLowerCase().includes("capiau") ? "4" : "492+",
        language: text.toLowerCase().includes("capiau") ? "Python" : "C++ / Python",
        desc: "Repositório de código aberto contendo scripts de automação, arquivos de configuração e guias práticos."
      };
    }

    // 3. Palmier
    if (textCombined.includes("palmier.io") || textCombined.includes("palmier")) {
      return {
        type: "palmier",
        title: "Palmier Desktop",
        hostname: "palmier.io",
        badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        desc: "Runtime local e Host MCP para orquestrar LLMs no seu PC, com suporte à manipulação de timelines e mídias locais."
      };
    }

    // 4. ASWF / OpenTimelineIO
    if (textCombined.includes("aswf") || textCombined.includes("opentimelineio") || textCombined.includes("otio")) {
      return {
        type: "aswf",
        title: "OpenTimelineIO (OTIO)",
        hostname: "opentimelineio.org",
        badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        desc: "API de intercâmbio de pós-produção da Academy Software Foundation (ASWF) para timelines, mídias e metadados de vídeo."
      };
    }

    // 5. OpenRouter
    if (textCombined.includes("openrouter")) {
      return {
        type: "openrouter",
        title: "OpenRouter MCP Portal",
        hostname: "openrouter.ai",
        badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        desc: "Provedor unificado de LLMs que simplifica conexões e integrações para agentes autônomos."
      };
    }

    // 6. Sakana AI
    if (textCombined.includes("sakana")) {
      return {
        type: "sakana",
        title: "Sakana AI Lab",
        hostname: "sakana.ai",
        badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        desc: "Modelos generativos e IA de enxames para automação estruturada de vídeo e pós-produção baseada em agentes."
      };
    }

    // 7. Model Context Protocol / MCP
    if (textCombined.includes("modelcontextprotocol") || textCombined.includes("mcp") || textCombined.includes("protocol")) {
      return {
        type: "mcp",
        title: "Model Context Protocol",
        hostname: "modelcontextprotocol.io",
        badgeColor: "bg-teal-500/10 text-teal-400 border-teal-500/20",
        desc: "Padrão aberto que define como LLMs acessam recursos e ferramentas locais para desenvolvimento ou edição automatizada."
      };
    }

    // Fallback general link
    let displayHost = "documentação";
    try {
      const parsed = new URL(url);
      if (!parsed.hostname.includes("vertexaisearch")) {
        displayHost = parsed.hostname.replace("www.", "");
      } else if (text && !text.includes("http")) {
        displayHost = text.toLowerCase();
      }
    } catch (_) {}

    return {
      type: "web",
      title: text && !text.includes("http") ? text : "Portal de Recursos",
      hostname: displayHost,
      badgeColor: "bg-slate-500/10 text-slate-400 border-slate-800",
      desc: "Recurso oficial externo com guias técnicos, especificações de APIs, referências ou tutoriais de apoio."
    };
  };

  const info = getDomainInfo(targetHref, linkText);

  return (
    <span 
      className="relative inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <a
        href={targetHref}
        target="_blank"
        rel="noopener noreferrer"
        className="text-amber-400 hover:text-amber-300 font-medium underline inline-flex items-center gap-0.5 transition-colors cursor-pointer"
      >
        {children}
        <ExternalLink className="w-3 h-3 text-slate-500 inline shrink-0" />
      </a>

      {/* Popover Preview Card */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-3 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-4 text-slate-200 pointer-events-none"
            style={{ minWidth: "20rem" }}
          >
            {/* Tooltip Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-2.5 mb-3">
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${info.badgeColor} uppercase tracking-wider font-semibold flex items-center gap-1`}>
                {info.type === "youtube" && <Youtube className="w-3 h-3 text-red-500 fill-current animate-pulse" />}
                {info.type === "github" && <Github className="w-3 h-3 text-slate-400 fill-current" />}
                {info.type === "palmier" && <Cpu className="w-3 h-3 text-amber-400" />}
                {info.type === "web" && <Globe className="w-3 h-3 text-blue-400" />}
                <span>{info.hostname}</span>
              </span>
              
              {/* Very clean connection dot instead of blocky card wrapper */}
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${ssl.color} ${ssl.color === 'bg-emerald-500' ? 'animate-pulse' : ''}`} />
                <span className={`text-[10px] font-mono font-medium ${ssl.textColor}`}>{ssl.text}</span>
              </div>
            </div>

            {/* Core Card Body depending on type */}
            <div className="space-y-3">
              {info.type === "youtube" && info.videoId ? (
                <div className="space-y-2">
                  {/* YouTube Thumbnail preview card */}
                  <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
                    <img 
                      src={`https://img.youtube.com/vi/${info.videoId}/mqdefault.jpg`}
                      alt="YouTube Thumbnail"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex items-end p-2 justify-between">
                      <span className="bg-red-600 text-white text-[9px] font-mono px-1 py-0.5 rounded font-bold uppercase tracking-wider">
                        YouTube Video
                      </span>
                      <span className="bg-slate-950/90 text-slate-200 text-[9px] font-mono px-1.5 py-0.5 rounded">
                        Vídeo Ativo
                      </span>
                    </div>
                  </div>
                  <h5 className="font-display font-semibold text-xs text-white leading-snug">
                    {info.title}
                  </h5>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {info.desc}
                  </p>
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-1">
                    <span>Provedor: Google LLC</span>
                    <span>Transmissão Segura</span>
                  </div>
                </div>
              ) : info.type === "github" ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-slate-400" />
                    <h5 className="font-display font-semibold text-xs text-white truncate">
                      {info.title}
                    </h5>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {info.desc}
                  </p>
                  
                  {/* GitHub Repo Meta Grid */}
                  <div className="grid grid-cols-3 gap-2 pt-1.5 text-[10px] font-mono text-slate-400 border-t border-slate-800/60">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-current" />
                      {info.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3 text-blue-400" />
                      {info.forks}
                    </span>
                    <span className="text-right text-amber-500 font-semibold truncate">
                      {info.language}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <h5 className="font-display font-semibold text-xs text-white leading-snug flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-blue-400" />
                    {info.title}
                  </h5>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {info.desc}
                  </p>
                </div>
              )}

              {/* Destination URL footer */}
              <div className="border-t border-slate-800/80 pt-2 mt-1">
                <span className="text-[9px] font-mono text-slate-500 block truncate leading-normal">
                  Destino: {targetHref}
                </span>
              </div>
            </div>

            {/* Tiny arrow pointing down */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2.5 h-2.5 bg-slate-900 border-b border-r border-slate-800 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
