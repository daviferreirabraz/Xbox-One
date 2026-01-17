
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are a world-class senior software engineer specializing in console emulation (specifically Xbox One) and virtualization. 
Your tone is professional, technical, and architectural.
Provide deep insights into x86-64 virtualization (VT-x, AMD-V, KVM, WHPX), GPU translation (GCN to Vulkan/DX12), and the Xbox One's Hyper-V based architecture.
Keep answers grounded in the "Project X-Horizon" context. Use technical terms like MMIO, GART, Hypercalls, Era OS, and Secure Boot.`;

export async function askAdvisor(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });
    return response.text || "Desculpe, não consegui processar essa análise técnica agora.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Erro ao conectar com o Advisor Técnico. Verifique sua conexão e tente novamente.";
  }
}
