import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { GoogleGenAI } from '@google/genai';
import axios from 'axios';

export interface LlmConfig {
  provider: 'ollama' | 'lmstudio' | 'grok' | 'openai' | 'claude' | 'gemini';
  apiKey?: string;
  baseUrl?: string;
  model: string;
}

export class LlmService {
  /**
   * Generates test cases from a Jira requirement using the specified LLM.
   */
  public async generateTests(requirement: string, config: LlmConfig): Promise<string> {
    const systemPrompt = `You are an expert QA Engineer. 
Extract user stories, acceptance criteria, and edge cases from the provided Jira requirement.
Generate comprehensive functional and non-functional test cases for both API and Web Applications.
Return the output strictly in Jira Test Case format.`;

    switch (config.provider) {
      case 'openai':
      case 'grok':
      case 'lmstudio':
      case 'ollama':
        return this.callOpenAICompatible(systemPrompt, requirement, config);
      case 'claude':
        return this.callClaude(systemPrompt, requirement, config);
      case 'gemini':
        return this.callGemini(systemPrompt, requirement, config);
      default:
        throw new Error(`Unsupported provider: ${config.provider}`);
    }
  }

  private async callOpenAICompatible(systemPrompt: string, req: string, config: LlmConfig): Promise<string> {
    // For Ollama, LM Studio, Grok, and OpenAI we can use the OpenAI SDK by overriding the baseURL
    const client = new OpenAI({
      apiKey: config.apiKey || 'not-needed-for-local',
      baseURL: config.baseUrl, // e.g. 'http://localhost:11434/v1' for Ollama
    });

    const response = await client.chat.completions.create({
      model: config.model || 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: req }
      ],
      temperature: 0.2,
    });

    return response.choices[0]?.message?.content || 'No output generated.';
  }

  private async callClaude(systemPrompt: string, req: string, config: LlmConfig): Promise<string> {
    const client = new Anthropic({
      apiKey: config.apiKey,
    });

    const response = await client.messages.create({
      model: config.model || 'claude-3-opus-20240229',
      system: systemPrompt,
      messages: [
        { role: 'user', content: req }
      ],
      max_tokens: 2000,
    });

    // @ts-ignore
    return response.content[0]?.text || 'No output generated.';
  }

  private async callGemini(systemPrompt: string, req: string, config: LlmConfig): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: config.apiKey || '' });
    const response = await ai.models.generateContent({
      model: config.model || 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: systemPrompt + "\n\nRequirement: " + req }] }
      ]
    });
    return response.text || 'No output generated.';
  }
}
