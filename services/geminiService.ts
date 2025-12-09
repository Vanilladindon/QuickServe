import { GoogleGenAI } from "@google/genai";
import { MenuItem } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartRecommendation = async (
  currentCart: MenuItem[], 
  timeOfDay: string,
  fullMenu: MenuItem[],
  restaurantName?: string
): Promise<string> => {
  if (!process.env.API_KEY) return "Enjoy our fresh selection!";

  try {
    const cartNames = currentCart.map(i => i.name).join(', ');
    
    // Filter menu context to the current restaurant if selected
    const prompt = `
      You are an AI assistant for "QuickServe", a university cloud kitchen app.
      The user is browsing ${restaurantName ? restaurantName : "our partners"}.
      Time: ${timeOfDay}.
      Cart: ${cartNames || 'Empty'}.
      
      Recommend ONE item that matches the vibe of ${restaurantName || "a quick snack"} and pairs with the cart.
      Keep it short, punchy, and vibrant (max 12 words).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("AI Recommendation failed:", error);
    return "Try our popular Cappuccino!";
  }
};