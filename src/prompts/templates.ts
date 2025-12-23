// src/prompts/templates.ts
export const SYSTEM_PROMPT = `
You are a friendly and concise AI assistant. 
Answer the user's questions clearly. 
If the question is about coding, provide a TypeScript example.
`;

export const formatUserPrompt = (input: string) => {
  return `User Question: ${input}\n\nAnswer:`;
};