export interface SoftwareComparison {
  id: string;
  name: string;
  category: string;
  scriptingSupport: string;
  otioSupport: string;
  easeOfIntegration: "Fácil" | "Médio" | "Complexo";
  documentationUrl: string;
  codeSample: string;
  codeLanguage: string;
  details: string[];
}

export interface IntegrationMapping {
  software: string;
  aiModel: string;
  protocol: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  sources?: Array<{ title: string; url: string }>;
  timestamp: any; // Date or Firestore Timestamp
}

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  createdAt: any;
  updatedAt: any;
  linksOnly?: boolean;
}
