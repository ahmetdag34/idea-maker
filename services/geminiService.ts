
import { GoogleGenAI, Type } from "@google/genai";
import { SideHustleIdea } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const ideaSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: "Fikrin başlığı.",
      },
      description: {
        type: Type.STRING,
        description: "Fikrin kısa ve net açıklaması.",
      },
      potential_earnings: {
        type: Type.STRING,
        description: "Tahmini potansiyel kazanç (örneğin, 'saatlik 200-500 TL', 'proje başına 5.000 TL').",
      },
      requirements: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "Bu işi yapmak için gerekenler (örneğin, 'İyi bir kamera', 'Grafik tasarım bilgisi').",
      },
    },
    required: ["title", "description", "potential_earnings", "requirements"],
  },
};

export const generateIdeas = async (userInput: string): Promise<SideHustleIdea[]> => {
  if (!userInput.trim()) {
    throw new Error("Lütfen yeteneklerinizi veya ilgi alanlarınızı girin.");
  }

  const prompt = `
    Bir yan gelir ve girişimcilik koçu olarak hareket et. Kullanıcının sağladığı şu bilgilere dayanarak 5 adet yaratıcı, basit ve uygulanabilir yan gelir (side hustle) fikri üret: "${userInput}".

    Her fikir için bir başlık, kısa bir açıklama, potansiyel kazanç ve gerekenleri belirt. Cevabın sadece JSON formatında ve belirlediğim şemaya uygun olsun. Başka hiçbir metin ekleme.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: ideaSchema,
      },
    });

    const jsonText = response.text.trim();
    const ideas = JSON.parse(jsonText);

    // Ensure the response is an array
    if (!Array.isArray(ideas)) {
      console.error("API response is not an array:", ideas);
      throw new Error("API'den beklenen formatta bir yanıt alınamadı.");
    }
    
    return ideas as SideHustleIdea[];

  } catch (error) {
    console.error("Error generating ideas with Gemini:", error);
    throw new Error("Fikirler üretilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.");
  }
};
