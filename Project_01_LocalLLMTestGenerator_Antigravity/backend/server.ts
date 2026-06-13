import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Basic health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', message: 'Local LLM Test Generator API running' });
});

import { LlmService, LlmConfig } from './src/services/llm.service';

const llmService = new LlmService();

// Endpoint: Generate Tests (Phase 3 Integration)
app.post('/api/generate', async (req: Request, res: Response) => {
  try {
    const { requirement, llmConfig } = req.body as { requirement: string, llmConfig: LlmConfig };
    
    if (!requirement || !llmConfig) {
      return res.status(400).json({ error: 'Missing requirement or llmConfig in request body.' });
    }

    const testCases = await llmService.generateTests(requirement, llmConfig);
    
    // Save generated test cases
    const outputDir = path.join(__dirname, 'output');
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
    const fileName = `GeneratedTest_${Date.now()}.md`;
    fs.writeFileSync(path.join(outputDir, fileName), testCases, 'utf8');
    
    res.status(200).json({ 
      success: true,
      message: 'Test generation successful',
      savedFile: fileName,
      data: testCases
    });
  } catch (error: any) {
    console.error('Error generating tests:', error);
    res.status(500).json({ success: false, error: error.message || 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
