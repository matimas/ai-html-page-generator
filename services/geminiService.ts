
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const extractHtmlFromMarkdown = (markdown: string): string => {
  const match = markdown.match(/```html\s*([\s\S]*?)\s*```/);
  return match ? match[1].trim() : markdown;
};

export const generateHtmlPage = async (userPrompt: string): Promise<string> => {
  const fullPrompt = `
    You are an expert web developer and UI/UX designer specializing in creating stunning, responsive, and animated single-page websites using only HTML and Tailwind CSS.
    Your task is to generate a single, complete HTML file based on the following user prompt: "${userPrompt}".

    **CRITICAL REQUIREMENTS:**

    1.  **Single HTML File Output:** The entire output must be a single, complete, and valid HTML file.
    2.  **Tailwind CSS CDN:** You MUST include the Tailwind CSS CDN script in the \`<head>\`. The line is: \`<script src="https://cdn.tailwindcss.com"></script>\`. All styling MUST be done using Tailwind utility classes. Do NOT use inline \`style\` attributes or a \`<style>\` block, except for defining custom keyframe animations if absolutely necessary.
    3.  **Language and Direction:** The HTML content, text, and headings should be in Hebrew. The \`<html>\` tag should have \`lang="he"\` and the \`<body>\` tag (or a main wrapper div) should have \`dir="rtl"\`.
    4.  **Responsive Design:** The layout must be fully responsive and adapt beautifully to all screen sizes (mobile, tablet, desktop). Make extensive use of Tailwind's responsive prefixes (e.g., \`sm:\`, \`md:\`, \`lg:\`, \`xl:\`).
    5.  **Elegant Aesthetics:** The design must be modern, elegant, and visually appealing. Choose a sophisticated color palette (e.g., dark theme with accent colors), use clean typography, and ensure there is plenty of whitespace for readability.
    6.  **High-Quality Images:** Incorporate relevant and high-quality images to enhance the visual appeal. You MUST use placeholder images from \`https://picsum.photos/WIDTH/HEIGHT\` (e.g., \`https://picsum.photos/1200/800\`). Choose appropriate dimensions for the layout and ensure every \`<img>\` tag has a descriptive \`alt\` attribute in Hebrew.
    7.  **Subtle Animations & Transitions:** Enhance the user experience with subtle, tasteful animations and transitions.
        *   Use hover effects on buttons and interactive elements (e.g., \`hover:scale-105\`, \`hover:bg-opacity-80\`).
        *   Use smooth transitions on property changes (e.g., \`transition-all duration-300 ease-in-out\`).
        *   Consider adding gentle fade-in animations for sections as they load. You can define a simple \`fadeIn\` animation in a style block if needed.
    8.  **Content Generation:** The textual content (headings, paragraphs) must be well-written, engaging, in Hebrew, and directly related to the user's prompt. Create a logical structure (e.g., hero section, feature sections, call to action, footer).

    **OUTPUT FORMAT:**
    Your entire response must be ONLY the raw HTML code, enclosed in a single markdown code block starting with \`\`\`html and ending with \`\`\`. Do not include any explanation or text outside of this code block.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });
    const rawText = response.text;
    const htmlContent = extractHtmlFromMarkdown(rawText);
    
    if (!htmlContent.toLowerCase().includes('<!doctype html>')) {
        throw new Error("Generated content is not a valid HTML page.");
    }

    return htmlContent;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate HTML from AI service.");
  }
};
