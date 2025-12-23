# A SIMPLE CHATBOT WITH TYPESCRIPT
## The project structure
```
.
├── README.md
└── src
    ├── config
    │   └── env.ts
    ├── index.ts
    ├── prompts
    │   └── templates.ts
    ├── svc
    │   └── aiService.ts
    └── types
        └── chat.ts
```
## How to run
Run the following command in the Terminal:
```bash
npx ts-node src/index.ts
```
The expected result on your console:
```bash
🤖 Bot is ready! (Type 'exit' to stop)

You:
```
- To exit the conversation, enter `exit`.
- To see history chat, enter `\log`.
- Note: **Ensure your `HF_TOKEN` is available**. Remember to create a `.env` file in the root and provide your `HF_TOKEN` here.