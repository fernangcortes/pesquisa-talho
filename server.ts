import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import net from "net";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const server = net.createServer();
    
    server.once("error", () => {
      resolve(false);
    });

    server.once("listening", () => {
      server.close(() => {
        const localServer4 = net.createServer();
        localServer4.once("error", () => {
          resolve(false);
        });
        localServer4.once("listening", () => {
          localServer4.close(() => {
            const localServer6 = net.createServer();
            localServer6.once("error", () => {
              resolve(false);
            });
            localServer6.once("listening", () => {
              localServer6.close(() => {
                resolve(true);
              });
            });
            localServer6.listen(port, "::1");
          });
        });
        localServer4.listen(port, "127.0.0.1");
      });
    });

    server.listen(port, "0.0.0.0");
  });
}

dotenv.config();

async function startServer() {
  const app = express();
  let port = parseInt(process.env.PORT || "3000", 10);

  app.use(express.json());

  // API Route for Gemini Search Grounding Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, linksOnly } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Mensagem é obrigatória." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: "GEMINI_API_KEY não configurada. Adicione sua chave em Settings > Secrets no AI Studio."
        });
      }

      // Lazy initialize GoogleGenAI client
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      let systemInstruction = `Você é o "Capiau-Talho AI Researcher", um assistente de inteligência artificial especializado na automatização de edição de vídeo, programação para pipelines de pós-produção e integração com tecnologias de IA.
Você está em um portal de pesquisa sobre as possibilidades de expandir o Capiau-Talho (um programa de talho de vídeo que utiliza OpenTimelineIO/OTIO e Kdenlive).

Suas diretrizes:
1. Responda em Português Brasileiro de forma profissional, fluida e amigável. Use termos técnicos originais em inglês (como 'scripting', 'runtime', 'embedding', 'RAG', 'MCP', 'grounding', 'framework', etc.) sem traduzi-los de forma forçada.
2. Seja prático: apresente códigos-exemplo curtos em Python, JSON, XML (MLT) ou JavaScript quando útil para esclarecer conceitos.
3. Use a ferramenta de busca (Google Search Grounding) para responder perguntas de forma embasada e com LINKS REAIS atualizados.
4. SEMPRE que citar ferramentas, repositórios ou documentação (ex: DaVinci Resolve API, Adobe Premiere Pro UXP, OpenTimelineIO, MCP Palmier, OpenRouter, Hermes Nous Research, NVIDIA Nemotron, Sakana AI, etc.), busque links oficiais reais usando seu search grounding e insira-os no formato de markdown: [Nome do Site](URL).
5. O público-alvo são editores que querem programar e desenvolvedores que querem automatizar vídeo. Fale em um tom estimulante e inovador.`;

      if (linksOnly) {
        systemInstruction += `\n\n[DIRETRIZ CRÍTICA DE LINKS]: O usuário ativou o modo 'Apenas Links'. Responda de forma extremamente objetiva e concisa. Forneça EXCLUSIVAMENTE uma lista de links reais relevantes encontrados (formatados como [Título do Site](URL)), acompanhados de uma única frase explicativa sobre o que é o recurso. Não inclua introduções longas, conclusões formais ou explicações extensas. Foque 100% em fornecer as conexões e URLs oficiais.`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }],
        },
      });

      const text = response.text || "Sem resposta do modelo.";
      const groundingMetadata = response.candidates?.[0]?.groundingMetadata || null;

      return res.json({
        text,
        groundingMetadata,
      });
    } catch (error: any) {
      console.error("Erro na API de chat do Gemini:", error);
      return res.status(500).json({
        error: error.message || "Erro interno do servidor ao processar a requisição com o Gemini."
      });
    }
  });

  // Serve static assets or use Vite dev server
  if (process.env.NODE_ENV !== "production") {
    console.log("Iniciando Vite em modo middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Iniciando servidor em modo de produção...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  async function startListening(currentPort: number) {
    const available = await isPortAvailable(currentPort);
    if (!available) {
      console.warn(`A porta ${currentPort} está em uso. Tentando a porta ${currentPort + 1}...`);
      startListening(currentPort + 1);
      return;
    }

    const server = app.listen(currentPort, "0.0.0.0", () => {
      console.log(`Servidor rodando em http://localhost:${currentPort}`);
    });

    server.on("error", (err: any) => {
      if (err.code === "EADDRINUSE") {
        console.warn(`A porta ${currentPort} está em uso. Tentando a porta ${currentPort + 1}...`);
        startListening(currentPort + 1);
      } else {
        console.error("Erro ao iniciar o servidor Express:", err);
      }
    });
  }

  startListening(port);
}

startServer().catch((err) => {
  console.error("Erro ao iniciar o servidor Express:", err);
});
