import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const generateRoadmap = async (concept: string) => {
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
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // Clean JSON if needed (Gemini sometimes adds markdown blocks)
    const cleanedText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
};
