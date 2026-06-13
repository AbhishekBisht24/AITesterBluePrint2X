# Findings

## Research
- **Input Specifications:** The user submits Jira requirements (copy-paste / chat). System must parse context (stories, acceptance criteria, edge cases).
- **Output Preferences:** Formatted in Jira format, saving structured functional/non-functional test cases (API + Web) into designated output folders. Optionally validate and produce reports.
- **LLM Settings:** Must support Ollama, LM Studio, Grok, OpenAI, Claude, and Gemini.

## Discoveries from 'Design/image.png'
- **Main UI Layout:** Left sidebar for history. Main panel for viewing the generated test cases from Ollama/Groq/OpenAI. Bottom prompt input bar.
- **Settings Layout:** Configuration panels to manage keys & URLs. Specifically identified: "Ollama Setting", "Groq Setting", and "Open AI API keys". Bottom buttons include "Test Connection" and "Save Button" to validate integration before chatting.

## Constraints
- **Tech Stack:** Node.js backend (TS) + React frontend (TS).
- **Execution constraint:** Code generation is halted until the `task_plan.md` blueprint is approved.
