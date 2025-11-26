import { GoogleGenAI } from "@google/genai";
import { BudgetData, AIAnalysisResult } from "../types";

const SYSTEM_INSTRUCTION = `You are an expert financial CFO and business consultant. 
Your job is to analyze business budget templates JSON data.
Provide critical, constructive feedback, identify potential risks not mentioned, and suggest actionable financial goals.
Keep your output structured, professional, and concise.`;

export const analyzeBudget = async (budget: BudgetData): Promise<AIAnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Analyze the following business budget plan:
    
    Business Name: ${budget.businessInfo.name}
    Industry: ${budget.businessInfo.industry}
    
    Financials Summary:
    - Revenue Items: ${JSON.stringify(budget.revenue)}
    - Operating Expenses: ${JSON.stringify(budget.operatingExpenses)}
    - Production Expenses: ${JSON.stringify(budget.productionExpenses)}
    - Capital Expenditures: ${JSON.stringify(budget.capitalExpenditures)}
    - Stated Risks: ${JSON.stringify(budget.risks)}
    - Goals: ${JSON.stringify(budget.goals)}

    Please provide a response in valid JSON format with the following schema:
    {
      "riskAssessment": "A paragraph evaluating their current risk exposure.",
      "strategicAdvice": "A paragraph on how to improve profitability based on the numbers.",
      "suggestions": ["Short bullet point 1", "Short bullet point 2", "Short bullet point 3"]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as AIAnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};
