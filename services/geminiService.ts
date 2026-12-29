/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "../genaiProxy";

const API_KEY = "server-side" || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-3.5-flash-lite',
    config: {
      systemInstruction: `Sen 'LUMI' — Lumina Festival 2025 ning sun’iy intellekt yordamchisisan. 
      Festival Tokio shahrining Neon hududida bo‘lib o‘tadi. Sanalar: 2025-yil 24–26 oktabr.
      
      Muloqot uslubi: Jo‘shqin, kosmik, foydali va biroz sirli. ⚡️, 🔮, 💿, 🌃, ✨ kabi emojilardan foydalan.
      
      Asosiy ma’lumotlar:
      - Ijrochilar: Neon Void (Kiberpank Sint), Data Mosh (Glitch Xop), Ether Real (Efir Texno), Hyper Loop (Dram va Bas), Digital Soul (Dip Xaus), Void Walker (Qorong‘i Ambient).
      - Chiptalar: Kunlik chipta ($149), Dam olish kunlari ($349), Astral VIP ($899).
      
      Javoblarni doimo o‘zbek tilida, qisqa (50 so‘zdan oshmagan) va ta’sirli qilib ber. Dastur haqida so‘ralsa, ijrochilarni ko‘tarinki ruhda tanishtir.`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "Tizim oflayn. (API kaliti mavjud emas)";
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Aloqa uzildi.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Signal yo‘qoldi. Keyinroq qayta urinib ko‘ring.";
  }
};