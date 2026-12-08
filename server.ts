import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import {
  formatInquiryReference,
  sanitizeField,
  validateInquiryInput,
} from './src/utils/inquiry';

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

interface StoredInquiry {
  referenceId: string;
  submittedAt: string;
  name: string;
  email: string;
  service: string;
  description: string;
  budget: string;
  timeline: string;
  consent: boolean;
  webhookForwarded: boolean;
}

const memoryInquiries: StoredInquiry[] = [];

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function persistInquiry(entry: StoredInquiry): Promise<void> {
  memoryInquiries.unshift(entry);
  if (memoryInquiries.length > 200) {
    memoryInquiries.length = 200;
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: StoredInquiry[] = [];
    try {
      const raw = await fs.readFile(INQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
    const updated = [entry, ...existing].slice(0, 500);
    await fs.writeFile(INQUIRIES_FILE, JSON.stringify(updated, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not persist inquiry to disk; kept in memory:', err);
  }
}

async function forwardToConfiguredWebhook(entry: StoredInquiry): Promise<boolean> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return false;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
  } catch {
    return false;
  }

  if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
    return false;
  }

  const host = parsedUrl.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '169.254.169.254' ||
    host.startsWith('10.') ||
    host.startsWith('192.168.')
  ) {
    return false;
  }

  try {
    const response = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studio: 'REDS DIGITALS',
        referenceId: entry.referenceId,
        submittedAt: entry.submittedAt,
        name: entry.name,
        email: entry.email,
        service: entry.service,
        budget: entry.budget,
        timeline: entry.timeline,
        description: entry.description,
      }),
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch (err) {
    console.warn('Optional webhook forwarding failed:', err);
    return false;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, studio: 'REDS DIGITALS' });
  });

  app.post('/api/contact', async (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};

    // Honeypot spam filter: pretend success silently if hidden bot field is populated
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return res.status(200).json({
        ok: true,
        referenceId: formatInquiryReference(Date.now(), 'BOT000'),
        submittedAt: new Date().toISOString(),
        persisted: false,
      });
    }

    const validation = validateInquiryInput(body);
    if (!validation.valid) {
      return res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields and try again.',
        errors: validation.errors,
      });
    }

    const now = Date.now();
    const referenceId = formatInquiryReference(now, crypto.randomBytes(3).toString('hex'));
    const submittedAt = new Date(now).toISOString();

    const record: StoredInquiry = {
      referenceId,
      submittedAt,
      ...validation.sanitized,
      webhookForwarded: false,
    };

    record.webhookForwarded = await forwardToConfiguredWebhook(record);
    await persistInquiry(record);

    return res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      submittedAt: record.submittedAt,
      webhookForwarded: record.webhookForwarded,
      summary: {
        name: record.name,
        email: record.email,
        service: record.service,
        budget: record.budget,
        timeline: record.timeline,
      },
    });
  });

  // High-thinking architectural brief generator using gemini-4-carbon
  app.post('/api/scope-brief', async (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const projectIdea = sanitizeField(body.projectIdea, 2500);
    const serviceFocus = sanitizeField(body.serviceFocus, 140) || 'Multi-Service Studio Engagement';
    const businessContext = sanitizeField(body.businessContext, 1000);

    if (projectIdea.length < 15) {
      return res.status(400).json({
        ok: false,
        message: 'Please describe your idea in at least 15 characters so we can structure a technical brief.',
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        ok: false,
        code: 'API_KEY_MISSING',
        message:
          'No Gemini API key is configured on the server yet. Attach a billing-enabled API key in Settings > Secrets to run high-thinking project brief analysis, or submit your project directly using the contact form.',
      });
    }

    try {
      const prompt = [
        `Primary service focus: ${serviceFocus}`,
        businessContext ? `Brand/Business context: ${businessContext}` : '',
        `Client inquiry / raw idea: ${projectIdea}`,
        'Generate a practical, realistic studio project scope brief tailored for REDS DIGITALS (Graphic Design & Branding, Website Design & Creation, Email Marketing, AI Content Creation, Digital Marketing, Workflow Automation). Do not invent fake metrics or timelines—give realistic milestone phases and clarifying questions.',
      ]
        .filter(Boolean)
        .join('\n\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-carbon',
        contents: prompt,
        config: {
          systemInstruction:
            'You are the Lead Digital Strategist and Systems Architect at REDS DIGITALS. Produce concise, grounded, actionable project briefs in plain professional language without buzzwords or fabricated statistics.',
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              executiveSummary: {
                type: Type.STRING,
                description: 'A crisp 2-3 sentence summary framing the project objective.',
              },
              recommendedServices: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Recommended REDS DIGITALS service pillars for this brief.',
              },
              keyDeliverables: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Concrete deliverables to produce across design, web, marketing, or automation.',
              },
              fiveStepRoadmap: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phase: { type: Type.STRING },
                    focus: { type: Type.STRING },
                  },
                },
                description: 'Aligned to Discover, Plan, Create, Review, Deliver.',
              },
              clarifyingQuestions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Three specific discovery questions to finalize scope.',
              },
            },
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        return res.status(502).json({
          ok: false,
          message: 'Received an empty response from the project brief engine. Please try again.',
        });
      }

      const parsed = JSON.parse(rawText);
      return res.status(200).json({
        ok: true,
        model: 'gemini-4-carbon',
        brief: parsed,
      });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const status = typeof errObj?.status === 'number' ? errObj.status : 500;
      const message = errObj?.message || 'Unable to generate project brief at this time.';

      if (status === 403 || status === 400 || /API_KEY|PERMISSION_DENIED/i.test(message)) {
        return res.status(403).json({
          ok: false,
          code: 'API_KEY_INVALID',
          message:
            'Your server API key could not access gemini-4-carbon. Please check or select a billing-enabled key in Settings > Secrets.',
        });
      }

      if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(message)) {
        return res.status(429).json({
          ok: false,
          code: 'QUOTA_OR_BILLING_REQUIRED',
          message:
            'gemini-4-carbon requires a billing-enabled API key in Settings > Secrets, or the current quota limit was reached.',
        });
      }

      return res.status(500).json({
        ok: false,
        message: 'Failed to analyze project brief. You can still submit your inquiry directly via the form.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    app.use(['/src/assets', '/assets'], (_req, res, next) => {
      res.setHeader('Cache-Control', 'public, max-age=3600');
      next();
    });
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { maxAge: '7d' }));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`REDS DIGITALS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start REDS DIGITALS server:', err);
  process.exit(1);
});
