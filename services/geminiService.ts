import { GoogleGenAI } from "@google/genai";
import type { FootballClub, WallpaperStyle } from '../types';

// Fix: Removed manual API key check to align with guideline to assume it's set in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

/**
 * Generates a creative and detailed prompt for the image generation model.
 */
export async function generateWallpaperPrompt(
  club: FootballClub,
  style: WallpaperStyle,
  resolution: { width: number, height: number }
): Promise<string> {
  const model = 'gemini-2.5-flash';
  const systemInstruction = `You are a creative assistant that generates vivid, exciting, and detailed prompts for an AI image generator. Your goal is to create a prompt that will result in a visually stunning wallpaper for a football fan. The prompt must be in English.`;

  const userPrompt = `
    Create a detailed image generation prompt for a wallpaper.
    
    - Football Club: ${club.name}
    - Club Colors: ${club.colors.join(' and ')}
    - Desired Style: ${style.name} (${style.description})
    - Style Keywords: ${style.promptHint}
    - Wallpaper Resolution: ${resolution.width}x${resolution.height}px

    Instructions:
    1. Combine the club's identity (name, colors) with the chosen style's aesthetics.
    2. Be descriptive and imaginative. Use powerful adjectives.
    3. The prompt should be a single, cohesive paragraph.
    4. Do NOT mention player names. Focus on the club's crest, colors, and iconic symbols or stadium.
    5. Ensure the core elements of the style are central to the prompt.
    6. Mention the club colors prominently.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });
    return response.text.trim();
  } catch (error) {
    console.error('Error generating wallpaper prompt:', error);
    throw new Error('Failed to communicate with Gemini API for prompt generation.');
  }
}

/**
 * Generates an image using the Imagen model based on the provided prompt.
 */
export async function generateImage(prompt: string, aspectRatio: '16:9' | '9:16'): Promise<string> {
  const model = 'imagen-4.0-generate-001';
  
  try {
    const response = await ai.models.generateImages({
      model,
      prompt: `${prompt}, high resolution, 8k, masterpiece, ultra detailed`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspectRatio,
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error('No image was generated.');
    }
  } catch (error) {
    console.error('Error generating image:', error);
    throw new Error('Failed to communicate with Imagen API for image generation.');
  }
}