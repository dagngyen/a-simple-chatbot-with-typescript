// src/services/aiService.ts
import { HfInference } from "@huggingface/inference";
import { CONFIG } from "../config/env";
import { ChatMessage, ChatResponse } from "../types/chat"; // Import new type

const hf = new HfInference(CONFIG.hfToken);

// NOW ACCEPTS A FULL HISTORY (Array), NOT JUST A STRING
export const generateResponse = async (history: ChatMessage[]): Promise<ChatResponse> => {
  try {
    const completion = await hf.chatCompletion({
      model: CONFIG.model,
      messages: history as any[], // We send the whole conversation log!
      max_tokens: CONFIG.maxTokens,
      temperature: CONFIG.temperature
    });

    const content = completion.choices[0].message.content || "No content.";

    return {
      success: true,
      data: { role: "assistant", content: content }, // Return formatted message
      timestamp: new Date()
    };

  } catch (error) {
    console.error("AI Error:", error);
    return {
      success: false,
      data: { role: "assistant", content: "Error connecting to AI." },
      timestamp: new Date()
    };
  }
};