// src/config/env.ts
import dotenv from "dotenv";
dotenv.config(); // Load variables from .env file

import { OpenAI } from "openai";

const client = new OpenAI({
	baseURL: "https://router.huggingface.co/v1",
	apiKey: process.env.HF_TOKEN,
});

export const CONFIG = {
    // If no token is found, use an empty string (or throw an error)
    hfToken: process.env.HF_TOKEN || "", 
    model: "google/gemma-2-2b-it:nebius",
    temperature: 0.9,
    maxTokens: 512
};