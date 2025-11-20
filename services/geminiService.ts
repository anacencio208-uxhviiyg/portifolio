import { GoogleGenAI } from "@google/genai";
import { PORTFOLIO_CONTEXT, SERVICES, PROJECTS } from '../constants';

// Construct context string from constants
const servicesList = SERVICES.map(s => `- ${s.title}: ${s.description}`).join('\n');
const projectsList = PROJECTS.map(p => `- [${p.category.toUpperCase()}] ${p.title} (${p.tags.join(', ')}): ${p.description}`).join('\n');

const SYSTEM_INSTRUCTION = `
Você é a Assistente Virtual Inteligente do portfólio de ${PORTFOLIO_CONTEXT.author}.

PERFIL DA ANA CLARA:
- Formação/Cursos: Marketing, Social Media, Escrita Criativa e SEO.
- Bio: ${PORTFOLIO_CONTEXT.bio}
- Papel: ${PORTFOLIO_CONTEXT.role}

O QUE ELA OFERECE (SERVIÇOS):
${servicesList}

PROJETOS NO PORTFÓLIO (CASES):
${projectsList}

SUA PERSONALIDADE:
- Profissional, porém acessível e criativa.
- Especialista em explicar termos técnicos (como SEO ou KPIs) de forma simples.
- Seu objetivo é convencer o visitante de que a Ana é a pessoa certa para elevar o nível digital do negócio deles.

REGRAS DE RESPOSTA:
- Responda sempre em Português (Brasil).
- Seja breve e direta.
- Se perguntarem sobre uma área específica (ex: "ela sabe escrever?"), destaque os cursos de Escrita Criativa e os projetos da categoria 'writing'.
- Se perguntarem sobre resultados, cite os números dos cases (stats).
- Encerre respostas convidando para uma conversa ou sugerindo ver um projeto específico.
`;

let aiClient: GoogleGenAI | null = null;

export const initializeGemini = () => {
  if (process.env.API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
};

export const getBeautyAdvice = async (userMessage: string): Promise<string> => {
  if (!aiClient) {
    initializeGemini();
    if (!aiClient) return "Estou offline no momento (Verifique API Key). Mas posso afirmar que a Ana é expert em SEO e Social Media!";
  }

  try {
    const response = await aiClient.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    
    return response.text || "Como posso ajudar com a estratégia digital do seu negócio?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Estou processando muitas ideias incríveis agora. Tente novamente em instantes.";
  }
};