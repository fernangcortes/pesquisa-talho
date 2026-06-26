import React, { useState, useRef, useEffect } from "react";
import { 
  Send, Sparkles, User, Cpu, Loader2, Link as LinkIcon, 
  HelpCircle, ChevronRight, Search, RefreshCw, Link2, Eye, ShieldAlert
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import InteractiveLink from "./InteractiveLink";
import ChatSidebar from "./ChatSidebar";
import ChatWelcome from "./ChatWelcome";
import ChatAuthPrompt from "./ChatAuthPrompt";
import { ChatMessage, Conversation } from "../types";
import { 
  auth, db, signInWithPopup, googleProvider, signOut, onAuthStateChanged 
} from "../lib/firebase";
import { 
  collection, doc, addDoc, setDoc, getDocs, onSnapshot, query, where, orderBy, deleteDoc, serverTimestamp 
} from "firebase/firestore";

export default function AiResearcherChat() {
  // Auth state
  const [user, setUser] = useState<any | null>(null);
  const [isSandbox, setIsSandbox] = useState<boolean>(false);
  const [isAuthChecking, setIsAuthChecking] = useState<boolean>(true);

  // Conversations history lists
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [localConversations, setLocalConversations] = useState<Conversation[]>([]);
  const [loadingConvs, setLoadingConvs] = useState<boolean>(false);
  
  // Active states
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  
  // User Input
  const [inputText, setInputText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [linksOnly, setLinksOnly] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Helper welcome message
  const getWelcomeMessage = (): ChatMessage => ({
    id: "welcome",
    role: "assistant",
    text: "Olá! Sou o **Capiau-Talho AI Researcher**. Estou conectado à busca em tempo real do Google (Search Grounding) para ajudá-lo a pesquisar sobre automação de vídeo, APIs de pós-produção, protocolos como o MCP e as últimas ferramentas de Inteligência Artificial.\n\nEscolha um dos temas sugeridos abaixo ou digite sua pergunta de pesquisa!",
    timestamp: new Date()
  });

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Auth monitoring listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usr) => {
      setIsAuthChecking(false);
      if (usr) {
        setUser(usr);
        setIsSandbox(false);
      } else {
        setUser(null);
        // If they logged out, reset states
        setConversations([]);
        setActiveConversationId(null);
        setMessages([getWelcomeMessage()]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync REMOTE conversations (Firestore)
  useEffect(() => {
    if (!user) return;
    setLoadingConvs(true);

    const q = query(
      collection(db, "conversations"),
      where("userId", "==", user.uid),
      orderBy("updatedAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: Conversation[] = [];
      snapshot.forEach((d) => {
        const data = d.data();
        list.push({
          id: d.id,
          userId: data.userId,
          title: data.title || "Nova Pesquisa",
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
          linksOnly: data.linksOnly || false
        });
      });
      
      setConversations(list);
      setLoadingConvs(false);

      // Auto-activate first conversation if none is active or active is deleted
      if (list.length > 0) {
        if (!activeConversationId || !list.some(c => c.id === activeConversationId)) {
          setActiveConversationId(list[0].id);
          setLinksOnly(list[0].linksOnly || false);
        }
      } else {
        setActiveConversationId(null);
      }
    }, (error) => {
      console.error("Erro ao sincronizar conversas Firestore:", error);
      setLoadingConvs(false);
    });

    return () => unsubscribe();
  }, [user]);

  // Sync LOCAL conversations (Sandbox)
  useEffect(() => {
    if (!isSandbox) return;
    const stored = localStorage.getItem("sandbox_conversations");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setLocalConversations(parsed);
        if (parsed.length > 0) {
          if (!activeConversationId || !parsed.some((c: any) => c.id === activeConversationId)) {
            setActiveConversationId(parsed[0].id);
            setLinksOnly(parsed[0].linksOnly || false);
          }
        }
      } catch (_) {}
    } else {
      // Create first empty conversation automatically in Sandbox
      const firstId = "local_conv_" + Math.random().toString(36).substring(2, 11);
      const initial: Conversation = {
        id: firstId,
        userId: "sandbox",
        title: "Pesquisa Inicial (Sandbox)",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        linksOnly: false
      };
      setLocalConversations([initial]);
      localStorage.setItem("sandbox_conversations", JSON.stringify([initial]));
      setActiveConversationId(firstId);
    }
  }, [isSandbox]);

  // Sync active MESSAGES (both Firestore & Local Storage fallback)
  useEffect(() => {
    if (user && activeConversationId) {
      // Load from FIRESTORE
      const msgsRef = collection(db, "conversations", activeConversationId, "messages");
      const q = query(msgsRef, orderBy("timestamp", "asc"));

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const list: ChatMessage[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          list.push({
            id: doc.id,
            role: data.role,
            text: data.text,
            sources: data.sources,
            timestamp: data.timestamp?.toDate() || new Date()
          } as ChatMessage);
        });
        
        if (list.length > 0) {
          setMessages(list);
        } else {
          setMessages([getWelcomeMessage()]);
        }
      });

      return () => unsubscribe();
    } else if (isSandbox && activeConversationId) {
      // Load from LOCAL STORAGE
      const localMsgs = localStorage.getItem(`messages_${activeConversationId}`);
      if (localMsgs) {
        try {
          setMessages(JSON.parse(localMsgs));
        } catch (_) {
          setMessages([getWelcomeMessage()]);
        }
      } else {
        setMessages([getWelcomeMessage()]);
      }
      
      // Update linksOnly configuration for the active conversation
      const currentConv = localConversations.find(c => c.id === activeConversationId);
      if (currentConv) {
        setLinksOnly(currentConv.linksOnly || false);
      }
    } else {
      setMessages([getWelcomeMessage()]);
    }
  }, [user, activeConversationId, isSandbox, localConversations]);

  // Google Login popup
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error("Falha na autenticação com o Google:", err);
    }
  };

  // Google Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsSandbox(false);
    } catch (err) {
      console.error("Erro ao desconectar:", err);
    }
  };

  // Handle Nova Conversa action
  const handleCreateConversation = async () => {
    if (user) {
      // Remote Firestore
      try {
        const docRef = await addDoc(collection(db, "conversations"), {
          userId: user.uid,
          title: "Nova Pesquisa",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          linksOnly: false
        });
        setActiveConversationId(docRef.id);
        setLinksOnly(false);
      } catch (err) {
        console.error("Erro ao criar conversa no Firestore:", err);
      }
    } else if (isSandbox) {
      // Local Sandbox
      const newId = "local_conv_" + Math.random().toString(36).substring(2, 11);
      const newConv: Conversation = {
        id: newId,
        userId: "sandbox",
        title: "Nova Pesquisa",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        linksOnly: false
      };
      const list = [newConv, ...localConversations];
      setLocalConversations(list);
      localStorage.setItem("sandbox_conversations", JSON.stringify(list));
      setActiveConversationId(newId);
      setLinksOnly(false);
    }
  };

  // Handle Delete Conversation
  const handleDeleteConversation = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (user) {
      try {
        // Delete conversation doc
        await deleteDoc(doc(db, "conversations", id));
        // Note: Firestore subcollection deletion is cleaner if we do it, but Firestore rules and database will let orphans remain. If active, we switch.
        if (activeConversationId === id) {
          setActiveConversationId(null);
        }
      } catch (err) {
        console.error("Erro ao apagar conversa do Firestore:", err);
      }
    } else if (isSandbox) {
      const list = localConversations.filter((c) => c.id !== id);
      setLocalConversations(list);
      localStorage.setItem("sandbox_conversations", JSON.stringify(list));
      localStorage.removeItem(`messages_${id}`);
      if (activeConversationId === id) {
        setActiveConversationId(list[0]?.id || null);
      }
    }
  };

  // Toggle link only mode
  const handleToggleLinksOnly = async () => {
    const newVal = !linksOnly;
    setLinksOnly(newVal);

    if (user && activeConversationId) {
      try {
        await setDoc(doc(db, "conversations", activeConversationId), {
          linksOnly: newVal
        }, { merge: true });
      } catch (err) {
        console.error("Erro ao atualizar linksOnly:", err);
      }
    } else if (isSandbox && activeConversationId) {
      const list = localConversations.map((c) => {
        if (c.id === activeConversationId) {
          return { ...c, linksOnly: newVal };
        }
        return c;
      });
      setLocalConversations(list);
      localStorage.setItem("sandbox_conversations", JSON.stringify(list));
    }
  };

  // Switch conversation
  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id);
    const list = user ? conversations : localConversations;
    const found = list.find(c => c.id === id);
    if (found) {
      setLinksOnly(found.linksOnly || false);
    }
  };

  // Send message to assistant
  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    let targetConvId = activeConversationId;
    let isDbFailureFallback = false;

    // Create a new conversation if none is active
    if (!targetConvId) {
      if (user) {
        try {
          const docRef = await addDoc(collection(db, "conversations"), {
            userId: user.uid,
            title: textToSend.length > 25 ? textToSend.substring(0, 25) + "..." : textToSend,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            linksOnly: linksOnly
          });
          targetConvId = docRef.id;
          setActiveConversationId(targetConvId);
        } catch (err) {
          console.error("Erro ao autogerar conversa:", err);
          // Gracefully fall back to local storage
          isDbFailureFallback = true;
          const fallbackId = "local_conv_fb_" + Math.random().toString(36).substring(2, 11);
          targetConvId = fallbackId;
          setActiveConversationId(fallbackId);
          
          const newConv: Conversation = {
            id: fallbackId,
            userId: "sandbox",
            title: textToSend.length > 25 ? textToSend.substring(0, 25) + "..." : textToSend,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            linksOnly: linksOnly
          };
          const list = [newConv, ...localConversations];
          setLocalConversations(list);
        }
      } else if (isSandbox) {
        const newId = "local_conv_" + Math.random().toString(36).substring(2, 11);
        const newConv: Conversation = {
          id: newId,
          userId: "sandbox",
          title: textToSend.length > 25 ? textToSend.substring(0, 25) + "..." : textToSend,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          linksOnly: linksOnly
        };
        const list = [newConv, ...localConversations];
        setLocalConversations(list);
        localStorage.setItem("sandbox_conversations", JSON.stringify(list));
        targetConvId = newId;
        setActiveConversationId(targetConvId);
      } else {
        return; // Non-sandbox, non-logged in
      }
    }

    // Prepare User Message object
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    // Update messages UI state immediately
    const prevMsgsWithoutWelcome = messages.filter(m => m.id !== "welcome");
    setMessages([...prevMsgsWithoutWelcome, userMsg]);
    setInputText("");
    setLoading(true);

    // Save User message to storage (Firestore or LocalStorage)
    if (user && targetConvId && !isDbFailureFallback && !targetConvId.startsWith("local_conv_")) {
      try {
        const msgsRef = collection(db, "conversations", targetConvId, "messages");
        await addDoc(msgsRef, {
          role: "user",
          text: textToSend,
          timestamp: serverTimestamp()
        });

        // Auto update conversation title if it is the first real message
        const currentTitle = conversations.find(c => c.id === targetConvId)?.title;
        if (!currentTitle || currentTitle === "Nova Pesquisa" || currentTitle.includes("Conversa")) {
          await setDoc(doc(db, "conversations", targetConvId), {
            title: textToSend.length > 25 ? textToSend.substring(0, 25) + "..." : textToSend,
            updatedAt: serverTimestamp()
          }, { merge: true });
        } else {
          await setDoc(doc(db, "conversations", targetConvId), {
            updatedAt: serverTimestamp()
          }, { merge: true });
        }
      } catch (err) {
        console.error("Erro ao gravar mensagem de usuário no Firestore:", err);
      }
    } else {
      const nextMsgs = [...prevMsgsWithoutWelcome, userMsg];
      localStorage.setItem(`messages_${targetConvId}`, JSON.stringify(nextMsgs));

      // Update title locally if needed
      const list = localConversations.map((c) => {
        if (c.id === targetConvId) {
          const title = c.title === "Nova Pesquisa" || c.title.includes("Pesquisa Inicial") || c.title.includes("Conversa")
            ? (textToSend.length > 25 ? textToSend.substring(0, 25) + "..." : textToSend)
            : c.title;
          return {
            ...c,
            title,
            updatedAt: new Date().toISOString()
          };
        }
        return c;
      });
      setLocalConversations(list);
      localStorage.setItem("sandbox_conversations", JSON.stringify(list));
    }

    // Query server
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: textToSend,
          linksOnly: linksOnly 
        })
      });

      if (!response.ok) {
        throw new Error("Falha na comunicação com o servidor de pesquisa.");
      }

      const data = await response.json();
      
      // Parse grounding sources
      let sourcesList: Array<{ title: string; url: string }> = [];
      if (data.groundingMetadata?.groundingChunks) {
        data.groundingMetadata.groundingChunks.forEach((chunk: any) => {
          if (chunk.web?.uri) {
            sourcesList.push({
              title: chunk.web.title || "Fonte externa",
              url: chunk.web.uri
            });
          }
        });
      }

      // Deduplicate sources
      const uniqueSources = sourcesList.filter((v, i, a) => a.findIndex(t => t.url === v.url) === i);

      // Save Assistant reply to storage
      if (user && targetConvId) {
        const msgsRef = collection(db, "conversations", targetConvId, "messages");
        await addDoc(msgsRef, {
          role: "assistant",
          text: data.text,
          sources: uniqueSources.length > 0 ? uniqueSources : null,
          timestamp: serverTimestamp()
        });
      } else if (isSandbox && targetConvId) {
        const assistantMsg: ChatMessage = {
          id: Math.random().toString(),
          role: "assistant",
          text: data.text,
          sources: uniqueSources.length > 0 ? uniqueSources : undefined,
          timestamp: new Date()
        };
        const finalMsgs = [...prevMsgsWithoutWelcome, userMsg, assistantMsg];
        setMessages(finalMsgs);
        localStorage.setItem(`messages_${targetConvId}`, JSON.stringify(finalMsgs));
      }
    } catch (error: any) {
      console.error("Erro no chat:", error);
      const errText = `Ocorreu um erro ao processar sua solicitação: ${error.message || "Erro desconhecido."}\n\nCertifique-se de que a variável de ambiente \`GEMINI_API_KEY\` esteja devidamente configurada no painel de Secrets do AI Studio.`;
      
      if (user && targetConvId) {
        const msgsRef = collection(db, "conversations", targetConvId, "messages");
        await addDoc(msgsRef, {
          role: "assistant",
          text: errText,
          timestamp: serverTimestamp()
        });
      } else if (isSandbox && targetConvId) {
        const errMsg: ChatMessage = {
          id: Math.random().toString(),
          role: "assistant",
          text: errText,
          timestamp: new Date()
        };
        const finalMsgs = [...prevMsgsWithoutWelcome, userMsg, errMsg];
        setMessages(finalMsgs);
        localStorage.setItem(`messages_${targetConvId}`, JSON.stringify(finalMsgs));
      }
    } finally {
      setLoading(false);
    }
  };

  // Determine current active list of conversations
  const currentConvsList = user ? conversations : localConversations;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl flex h-[650px] overflow-hidden text-slate-100 shadow-2xl">
      
      {/* 1. Left Sidebar Component */}
      <ChatSidebar
        user={user}
        conversations={currentConvsList}
        activeId={activeConversationId}
        loading={loadingConvs}
        onSelect={handleSelectConversation}
        onCreate={handleCreateConversation}
        onDelete={handleDeleteConversation}
        onLogin={handleLogin}
        onLogout={handleLogout}
        isSandbox={isSandbox}
      />

      {/* 2. Main Chat Panel */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-900/40">
        
        {/* Auth Monitor Loading fallback */}
        {isAuthChecking ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
            <span className="text-xs font-mono text-slate-400">Verificando segurança...</span>
          </div>
        ) : (!user && !isSandbox) ? (
          /* Show Auth Prompt if not logged in and not in sandbox */
          <ChatAuthPrompt 
            onLogin={handleLogin} 
            onSandbox={() => setIsSandbox(true)} 
          />
        ) : (
          /* Normal Active Chat content */
          <>
            {/* Header */}
            <div className="bg-slate-950 border-b border-slate-900 px-5 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="bg-amber-500/10 text-amber-400 p-2 rounded-xl border border-amber-500/20 shadow-lg shadow-amber-500/5">
                  <Sparkles className="w-4 h-4 stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white leading-tight">
                    {currentConvsList.find(c => c.id === activeConversationId)?.title || "Chatbot de Pesquisa"}
                  </h4>
                  <span className="text-[10px] text-slate-500 flex items-center gap-1.5 font-mono mt-0.5">
                    <Search className="w-3 h-3 text-emerald-400" />
                    <span>GOOGLE SEARCH GROUNDING CONECTADO</span>
                  </span>
                </div>
              </div>

              {/* Reset/Clean active chat action */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    if (window.confirm("Deseja mesmo limpar as mensagens desta conversa?")) {
                      if (user && activeConversationId) {
                        // Deleting messages subcollection is done by deleting conversation and recreating, or we can just empty local representation. 
                        // For simplicity, we just clear local display, or we suggest creating a New Conversation.
                        handleCreateConversation();
                      } else if (isSandbox && activeConversationId) {
                        setMessages([getWelcomeMessage()]);
                        localStorage.removeItem(`messages_${activeConversationId}`);
                      }
                    }
                  }}
                  title="Limpar mensagens desta conversa"
                  className="text-slate-500 hover:text-slate-300 p-2 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer border border-slate-900 hover:border-slate-800"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Shimmering Progress Bar */}
            <div className="h-0.5 w-full bg-slate-950 shrink-0 overflow-hidden relative border-b border-slate-900">
              {loading && (
                <div className="absolute top-0 bottom-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-400 to-transparent animate-shimmer"></div>
              )}
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin scrollbar-thumb-slate-800">
              {messages.length <= 1 && !loading ? (
                <ChatWelcome onSelectPrompt={handleSend} />
              ) : (
                messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-3.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    
                    {msg.role === "assistant" && (
                      <div className="w-8.5 h-8.5 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-400/20 shrink-0 shadow-lg shadow-amber-500/5">
                        <Cpu className="w-4.5 h-4.5 stroke-[1.5]" />
                      </div>
                    )}

                    <div className={`max-w-[85%] rounded-2xl p-4.5 border shadow-xl ${
                      msg.role === "user" 
                        ? "bg-slate-800/80 border-slate-700/60 text-slate-100 rounded-tr-none" 
                        : "bg-slate-950/70 border-slate-900/90 text-slate-300 rounded-tl-none"
                    }`}>
                      <div className="space-y-1">
                        <div className="markdown-body text-slate-300">
                          <ReactMarkdown
                            components={{
                              a: ({ href, children }) => (
                                <InteractiveLink href={href}>
                                  {children}
                                </InteractiveLink>
                              ),
                              p: ({ children }) => (
                                <p className="text-sm leading-relaxed mb-3 text-slate-300 break-words last:mb-0">
                                  {children}
                                </p>
                              ),
                              strong: ({ children }) => (
                                <strong className="text-white font-semibold">
                                  {children}
                                </strong>
                              ),
                              code: ({ children }) => (
                                <code className="bg-slate-900/60 px-1.5 py-0.5 rounded text-xs text-amber-300 font-mono border border-slate-800/40">
                                  {children}
                                </code>
                              ),
                              pre: ({ children }) => (
                                <pre className="bg-slate-950 p-4 rounded-xl border border-slate-850 overflow-x-auto text-[11px] font-mono text-amber-200 leading-relaxed max-h-72 my-3.5">
                                  {children}
                                </pre>
                              ),
                              ul: ({ children }) => (
                                <ul className="list-disc pl-5 mb-3.5 text-slate-300 space-y-1.5 text-sm">
                                  {children}
                                </ul>
                              ),
                              ol: ({ children }) => (
                                <ol className="list-decimal pl-5 mb-3.5 text-slate-300 space-y-1.5 text-sm">
                                  {children}
                                </ol>
                              ),
                              li: ({ children }) => (
                                <li className="leading-relaxed">
                                  {children}
                                </li>
                              ),
                              h1: ({ children }) => (
                                <h1 className="font-display font-extrabold text-base text-white mt-4.5 mb-2.5">
                                  {children}
                                </h1>
                              ),
                              h2: ({ children }) => (
                                <h2 className="font-display font-bold text-sm text-white mt-4 mb-2">
                                  {children}
                                </h2>
                              ),
                              h3: ({ children }) => (
                                <h3 className="font-display font-bold text-xs text-slate-300 mt-3 mb-1">
                                  {children}
                                </h3>
                              ),
                            }}
                          >
                            {msg.text}
                          </ReactMarkdown>
                        </div>
                      </div>

                      {/* Search Grounding sources listed at the bottom */}
                      {msg.sources && msg.sources.length > 0 && (
                        <div className="mt-4 pt-3.5 border-t border-slate-900/80 space-y-2">
                          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                            <Link2 className="w-3 h-3 text-amber-500" />
                            <span>FONTES ENCONTRADAS NA PESQUISA:</span>
                          </div>
                          
                          <div className="flex flex-wrap gap-x-2 gap-y-1.5 pt-1">
                            {msg.sources.map((source, idx) => (
                              <div key={idx} className="bg-slate-900/40 hover:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-850 text-[11px] flex items-center gap-1.5 transition-colors">
                                <LinkIcon className="w-3 h-3 text-blue-400 shrink-0" />
                                <InteractiveLink href={source.url}>
                                  {source.title}
                                </InteractiveLink>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {msg.role === "user" && (
                      <div className="w-8.5 h-8.5 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20 shrink-0 shadow-lg shadow-blue-500/5">
                        <User className="w-4.5 h-4.5 stroke-[1.5]" />
                      </div>
                    )}

                  </div>
                ))
              )}

              {/* Waiting Loader state */}
              {loading && (
                <div className="flex gap-3.5 justify-start">
                  <div className="w-8.5 h-8.5 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-400/20 shrink-0 shadow-lg shadow-amber-500/5">
                    <Cpu className="w-4.5 h-4.5 stroke-[1.5]" />
                  </div>
                  <div className="bg-slate-950/70 border border-slate-900 rounded-2xl rounded-tl-none p-4.5 text-slate-400 text-xs flex items-center gap-2.5 max-w-[85%] shadow-xl">
                    <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                    <span className="font-mono text-[11px]">Buscando no Google & gerando insights estruturados...</span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Link-Only Focus mode and Input Area */}
            <div className="p-4 bg-slate-950 border-t border-slate-900 shrink-0 space-y-3">
              
              {/* Links-Only toggle bar */}
              <div className="flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={handleToggleLinksOnly}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                    linksOnly
                      ? "bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-md shadow-amber-500/5"
                      : "bg-transparent text-slate-500 border-slate-900 hover:text-slate-300 hover:border-slate-800"
                  }`}
                >
                  <Link2 className={`w-3.5 h-3.5 ${linksOnly ? "text-amber-400" : "text-slate-500"}`} />
                  <span>Focar apenas em retornar Links</span>
                </button>
                
                {linksOnly && (
                  <span className="text-[10px] font-mono text-amber-500 animate-pulse bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10">
                    DIRETRIZ DE EXCLUSIVIDADE DE LINKS ATIVA
                  </span>
                )}
              </div>

              {/* Chat Input form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputText);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    linksOnly
                      ? "Pesquise para obter exclusivamente uma listagem de links oficiais..."
                      : "Faça uma pergunta sobre APIs de vídeo, Kdenlive, OTIO, MCP, Sakana AI, etc..."
                  }
                  disabled={loading}
                  className="flex-1 bg-slate-900 border border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/40 focus:ring-1 focus:ring-amber-500/20 transition-all disabled:opacity-50 font-sans"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim() || loading}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 rounded-xl font-bold text-xs transition-all disabled:opacity-50 flex items-center justify-center gap-1.5 shrink-0 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span className="hidden sm:inline">Pesquisar</span>
                </button>
              </form>
            </div>
          </>
        )}
      </div>

    </div>
  );
}
