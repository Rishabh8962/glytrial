import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY as string | undefined;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

function getLocalRecommendations(userMajor: string, userInterests: string[], listings: any[]) {
  const major = userMajor.toLowerCase().trim();
  const interests = userInterests
    .map(i => i.toLowerCase().trim())
    .filter(Boolean);

  const scored = listings.map((listing: any) => {
    const title = `${listing.title || ''}`.toLowerCase();
    const category = `${listing.category || ''}`.toLowerCase();
    const description = `${listing.description || ''}`.toLowerCase();
    let score = 0;

    if (major) {
      if (title.includes(major)) score += 3;
      if (category.includes(major)) score += 2;
      if (description.includes(major)) score += 1;
    }

    interests.forEach((interest) => {
      if (title.includes(interest)) score += 3;
      if (category.includes(interest)) score += 2;
      if (description.includes(interest)) score += 1;
    });

    return { id: listing.id, score };
  });

  const recommended = scored
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.id);

  return recommended.length > 0
    ? recommended
    : listings.slice(0, Math.min(4, listings.length)).map((listing: any) => listing.id);
}

export async function getRecommendations(userMajor: string, userInterests: string[], listings: any[]) {
  if (!apiKey) {
    console.warn("No GEMINI_API_KEY configured; using local fallback recommendations.");
    return getLocalRecommendations(userMajor, userInterests, listings);
  }

  try {
    const prompt = `
      As a smart marketplace assistant for college students, recommend products to a student.
      Student Info:
      - Major: ${userMajor}
      - Interests: ${userInterests.join(", ")}

      Available Listings (titles and categories):
      ${listings.map(l => `- ${l.title} (Category: ${l.category}, ID: ${l.id})`).join("\n")}

      Return a list of listing IDs that would be most relevant to this student.
    `;

    const response = await ai!.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            reasoning: { type: Type.STRING }
          },
          required: ["recommendedIds"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result.recommendedIds;
  } catch (error) {
    console.error("Gemini Recommendation Error:", error);
    return getLocalRecommendations(userMajor, userInterests, listings);
  }
}
