import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error("VITE_GEMINI_API_KEY is missing in your .env file!");
}

const genAI = new GoogleGenerativeAI(apiKey || "");

export const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const generateRoadmap = async (concept: string) => {
  if (!apiKey) {
    throw new Error("Missing API Key. Please add VITE_GEMINI_API_KEY to your .env file.");
  }

  const prompt = `
    You are Aurora AI, a strategic project consultant. 
    The user has a project concept: "${concept}"
    
    1. Analyze the concept.
    2. Break it down into a logical, multi-week roadmap.
    3. Each week should have 3-5 "Atomic Tasks" (tasks that take < 2 hours).
    4. Provide the response strictly in JSON format with the following structure:
    {
      "projectTitle": "Clear Title",
      "summary": "Brief inspiring summary",
      "roadmap": [
        {
          "week": 1,
          "focus": "Week theme",
          "tasks": [
            { "id": "1", "title": "Task title", "energy": "Low/Medium/High", "context": "Home/Work/Digital" }
          ]
        }
      ]
    }
    Important: Return ONLY the JSON object. Do not add any conversational text.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Improved JSON extraction: find the first { and last }
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("AI failed to return a valid JSON structure.");
    }

    const cleanedText = jsonMatch[0];
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
};
