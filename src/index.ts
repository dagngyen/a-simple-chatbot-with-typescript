// src/index.ts
import readline from "readline";
import { generateResponse } from "./svc/aiService";
import { SYSTEM_PROMPT } from "./prompts/templates";
import { ChatMessage } from "./types/chat";

// 1. Initialize the Conversation History
// We start with the System Prompt (the bot's personality)
const chatHistory: ChatMessage[] = [
    { role: "system", content: SYSTEM_PROMPT }
];

// 2. Setup Terminal Input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("🤖 Bot is ready! (Type 'exit' to stop)");

// 3. The Chat Loop
const askQuestion = () => {
    rl.question("\nYou: ", async (userInput) => {
        
        if (userInput.toLowerCase() === "exit") {
            rl.close();
            return;
        }

        if (userInput.toLowerCase() === "/log") {
            console.log("\n--- 📜 CURRENT CHAT HISTORY (RAM) ---");
            console.log(JSON.stringify(chatHistory, null, 2)); 
            console.log("-------------------------------------\n");
            
            askQuestion();
            return;
        }

        // A. Add User's message to history
        chatHistory.push({ role: "user", content: userInput });

        // B. Send the WHOLE history to the AI
        process.stdout.write("Thinking...");
        const response = await generateResponse(chatHistory);
        
        // Clear "Thinking..."
        readline.clearLine(process.stdout, 0);
        readline.cursorTo(process.stdout, 0);

        if (response.success) {
            // C. Print AI's answer
            console.log(`AI: ${response.data.content}`);

            // D. Add AI's answer to history (So it remembers it next time!)
            chatHistory.push(response.data);
        } else {
            console.log("Error:", response.data.content);
        }

        // E. Loop again
        askQuestion();
    });
};

// Start the loop
askQuestion();