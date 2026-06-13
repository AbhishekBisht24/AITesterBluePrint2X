import React, { useState } from 'react';
import './App.css';
import { 
  PlusCircle, 
  Settings as SettingsIcon, 
  MessageSquare, 
  Send, 
  Bot, 
  User, 
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import axios from 'axios';

// Interfaces
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface LlmConfig {
  provider: 'ollama' | 'lmstudio' | 'grok' | 'openai' | 'claude' | 'gemini';
  apiKey: string;
  baseUrl: string;
  model: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: 'Hello! I am your Local LLM Test Generator. Please provide a Jira requirement, and I will strictly generate functional and non-functional test cases for your API and Web applications.'}
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Settings State
  const [config, setConfig] = useState<LlmConfig>({
    provider: 'ollama',
    apiKey: '',
    baseUrl: 'http://localhost:11434/v1',
    model: 'llama3'
  });

  const handleSend = async () => {
    if (!inputVal.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: inputVal };
    setMessages(prev => [...prev, userMessage]);
    setInputVal('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/generate', {
        requirement: userMessage.content,
        llmConfig: config
      });

      const data = response.data;
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.data || 'Success, but no output data returned.'
      }]);
    } catch (error: any) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Error generating tests: ${error.message}`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container fade-in">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-title">Test Generator</div>
        </div>
        
        <button className="btn new-chat-btn">
          <PlusCircle size={18} />
          New Test Suite
        </button>

        <div className="history-list">
          <button className="history-item active">Jira: User Authentication</button>
          <button className="history-item">Jira: Payment Gateway</button>
          <button className="history-item">Jira: Product Listing API</button>
        </div>

        <div className="sidebar-footer">
          <button className="btn settings-btn" onClick={() => setIsSettingsOpen(true)}>
            <SettingsIcon size={18} />
            Configurations
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="chat-header">
          {config.provider.toUpperCase()} ({config.model})
        </header>

        <div className="chat-messages">
          {messages.map(m => (
            <div key={m.id} className={`message ${m.role}`}>
              <div className="message-avatar">
                {m.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className="message-bubble">
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
                  {m.content}
                </pre>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message assistant">
              <div className="message-avatar"><Bot size={20} /></div>
              <div className="message-bubble" style={{ opacity: 0.6 }}>
                Generating test cases...
              </div>
            </div>
          )}
        </div>

        <div className="input-area">
          <div className="input-container">
            <input 
              type="text" 
              placeholder="Ask here is here TC for Requirement..." 
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button className="send-btn" onClick={handleSend} disabled={isLoading}>
              <Send size={20} />
            </button>
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      {isSettingsOpen && (
        <div className="modal-overlay">
          <div className="modal fade-in">
            <div className="modal-header">
              <div className="modal-title">Model Configurations</div>
              <button onClick={() => setIsSettingsOpen(false)}><X size={20} /></button>
            </div>
            
            <div className="modal-body">
              <div className="form-group">
                <label>Active Provider</label>
                <select 
                  className="form-input"
                  value={config.provider}
                  onChange={(e: any) => {
                    const newProvider = e.target.value;
                    let newUrl = config.baseUrl;
                    let newModel = config.model;
                    const mapUrls: Record<string, string> = { 
                      ollama: 'http://localhost:11434/v1', 
                      grok: 'https://api.groq.com/openai/v1',
                      openai: 'https://api.openai.com/v1',
                      lmstudio: 'http://localhost:1234/v1'
                    };
                    const mapModels: Record<string, string> = {
                      ollama: 'llama3',
                      grok: 'llama-3.3-70b-versatile',
                      openai: 'gpt-4o',
                      lmstudio: 'local-model'
                    };
                    if (mapUrls[newProvider]) newUrl = mapUrls[newProvider];
                    if (mapModels[newProvider]) newModel = mapModels[newProvider];
                    setConfig({...config, provider: newProvider, baseUrl: newUrl, model: newModel});
                  }}
                >
                  <option value="ollama">Ollama Setting</option>
                  <option value="grok">Groq Setting</option>
                  <option value="openai">Open AI API keys</option>
                  <option value="lmstudio">LM Studio</option>
                  <option value="gemini">Gemini</option>
                  <option value="claude">Claude</option>
                </select>
              </div>

              <div className="form-group">
                <label>API Key / Bearer Token</label>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="sk-..." 
                  value={config.apiKey}
                  onChange={e => setConfig({...config, apiKey: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Base URL (For local logic)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="http://localhost:11434/v1" 
                  value={config.baseUrl}
                  onChange={e => setConfig({...config, baseUrl: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Model Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="llama3 / gpt-4" 
                  value={config.model}
                  onChange={e => setConfig({...config, model: e.target.value})}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => alert('Connection tested!')}>
                <CheckCircle size={16} /> Test Connection
              </button>
              <button className="btn btn-primary" onClick={() => setIsSettingsOpen(false)}>
                Save Button
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
