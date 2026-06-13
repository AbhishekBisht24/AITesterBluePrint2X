# Task Plan - Blueprint

## Goals
Develop the **Local LLM Test Generator**, a Node.js (TypeScript) backend and React (TypeScript) frontend application that takes Jira requirements via text/chat and generates functional and non-functional API and Web Application test cases in Jira format.

## Phases
- Phase 0: Initialization (Completed)
- Phase 1: Discovery & Blueprint Generation (Current - pending approval)
- Phase 2: Project Setup (Backend + Frontend)
- Phase 3: Core LLM Integrations (Ollama, LM Studio, Grok, OpenAI, Claude, Gemini)
- Phase 4: UI Implementation (Chat Interface, Settings Panel, History Sidebar)
- Phase 5: Testing & Validation 

## Blueprint Spec
### 1. Architecture
- **Backend**: Node.js + Express (TypeScript). Handles LLM API routing, test scenario extraction, generation logic, file saving, and test execution.
- **Frontend**: React (TypeScript) + modern CSS. Handles user interactions.

### 2. UI Modules (Based on Design)
- **Main Chat View**: Sidebar for "History", Central view for generated test cases, Bottom input bar for inserting Jira requirement text.
- **Settings View**: Form to configure and test connections for Ollama Setting, Groq Setting, and Open AI API keys (extendable to LM Studio, Claude, Gemini). Includes "Test Connection" and "Save" buttons.

### 3. Workflow Steps
1. **Input**: User inserts Jira requirement text in the chat input.
2. **Parsing**: Backend extracts user stories, acceptance criteria, edge cases.
3. **Generation**: Evaluates testing type (API/Web, Functional/Non-Functional) and uses selected LLM (e.g., Ollama) to output structured Jira format test cases.
4. **Execution/Save**: Save generated tests to designated output folder. Allow optional runtime validation.
5. **Report**: Log actions and produce summary report.

## Checklists
- [x] Create initialization files
- [x] Ask discovery questions
- [x] Receive user input for discovery
- [x] Analyze Design folder
- [x] Approve blueprint in `task_plan.md`
- [x] Phase 2: Project Setup (Node.js & React initialized)
- [x] Phase 3: Core LLM Integrations (Server, SDKs, Parsers, Persistence)
- [x] Phase 4: UI Implementation (Premium Dark Mode, Sidebar, Main Chat, Settings)
- [ ] Phase 5: Testing & Validation
