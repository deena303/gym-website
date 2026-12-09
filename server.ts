import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createServer as createViteServer } from 'vite';
import {
  getSupabaseServerClient,
  insertInquiryToSupabase,
} from './lib/supabaseServer.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_GOALS = new Set([
  'Weight Loss',
  'Muscle Gain',
  'Muscle Hypertrophy',
  'Fat Loss & Conditioning',
  'Strength Foundations',
  '1-on-1 Personal Training',
  'General Fitness',
]);

const ALLOWED_TIMES = new Set(['Morning', 'Evening']);

const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

interface InquiryRecord {
  id: string;
  source: 'contact_form' | 'quick_whatsapp';
  fullName: string;
  phone: string;
  goal: string;
  workoutTime: string;
  plan: string;
  message: string;
  createdAt: string;
  deliveryMode: 'cloud_api' | 'whatsapp_handoff';
}

const memoryStore: InquiryRecord[] = [];
const rateLimitMap = new Map<string, { count: number; windowStart: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function normalizeIndianWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits || '916382097752';
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(clientKey);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    rateLimitMap.set(clientKey, { count: 1, windowStart: now });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function saveInquiry(record: InquiryRecord): Promise<{ supabaseSaved: boolean }> {
  memoryStore.push(record);

  const supabaseResult = await insertInquiryToSupabase({
    id: record.id,
    source: record.source,
    full_name: record.fullName,
    phone: record.phone,
    goal: record.goal,
    workout_time: record.workoutTime,
    plan: record.plan,
    message: record.message,
    delivery_mode: record.deliveryMode,
    created_at: record.createdAt,
  });

  if (!supabaseResult.ok && supabaseResult.error && supabaseResult.error !== 'Supabase is not configured') {
    console.warn('Supabase inquiry insert failed (falling back to local store):', supabaseResult.error);
  }

  try {
    if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
      return { supabaseSaved: supabaseResult.ok };
    }
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: InquiryRecord[] = [];
    try {
      const content = await fs.readFile(INQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing.slice(-500), null, 2), 'utf8');
  } catch {
    // In-memory store retains the inquiry if disk is read-only
  }

  return { supabaseSaved: supabaseResult.ok };
}

function formatWhatsAppText(
  record: Omit<InquiryRecord, 'id' | 'source' | 'createdAt' | 'deliveryMode'>
): string {
  const lines = [
    '*New Zeus Fitness Studio Inquiry*',
    `Name: ${record.fullName}`,
    `Phone: ${record.phone}`,
    `Goal: ${record.goal}`,
    `Preferred Time: ${record.workoutTime}`,
  ];
  if (record.plan) {
    lines.push(`Plan Interest: ${record.plan}`);
  }
  if (record.message) {
    lines.push(`Message: ${record.message}`);
  }
  return lines.join('\n');
}

async function sendViaWhatsAppCloudApi(
  targetNumber: string,
  textBody: string
): Promise<boolean> {
  const token = process.env.WHATSAPP_CLOUD_API_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (!token || !phoneNumberId) {
    return false;
  }
  if (!/^[a-zA-Z0-9_-]+$/.test(phoneNumberId)) {
    return false;
  }

  try {
    const endpoint = `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: targetNumber,
        type: 'text',
        text: { body: textBody },
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'zeus-fitness-contact',
      supabaseConfigured: Boolean(getSupabaseServerClient()),
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes or call +91 63820 97752 directly.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    const fullName = sanitizeText(body.fullName, 100);
    const phone = sanitizeText(body.phone, 24);
    const rawGoal = sanitizeText(body.goal, 60);
    const rawTime = sanitizeText(body.workoutTime, 20);
    const plan = sanitizeText(body.plan, 80);
    const message = sanitizeText(body.message, 600);

    if (fullName.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name.' });
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid 10-digit phone or WhatsApp number.',
      });
      return;
    }

    const goal = ALLOWED_GOALS.has(rawGoal) ? rawGoal : 'General Fitness';
    const workoutTime = ALLOWED_TIMES.has(rawTime) ? rawTime : 'Evening';

    const ownerNumber = normalizeIndianWhatsAppNumber(
      process.env.OWNER_WHATSAPP_NUMBER || '916382097752'
    );

    const formattedText = formatWhatsAppText({
      fullName,
      phone,
      goal,
      workoutTime,
      plan,
      message,
    });

    const deliveredViaCloudApi = await sendViaWhatsAppCloudApi(ownerNumber, formattedText);
    const deliveryMode: 'cloud_api' | 'whatsapp_handoff' = deliveredViaCloudApi
      ? 'cloud_api'
      : 'whatsapp_handoff';

    const record: InquiryRecord = {
      id: crypto.randomUUID(),
      source: 'contact_form',
      fullName,
      phone,
      goal,
      workoutTime,
      plan,
      message,
      createdAt: new Date().toISOString(),
      deliveryMode,
    };

    const { supabaseSaved } = await saveInquiry(record);

    const whatsappUrl = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(formattedText)}`;

    res.status(201).json({
      ok: true,
      inquiryId: record.id,
      deliveryMode,
      supabaseSaved,
      recipientDisplay: '+91 63820 97752',
      whatsappUrl,
    });
  });

  app.post('/api/quick-whatsapp', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a moment or call +91 63820 97752 directly.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    const rawMessage = sanitizeText(body.message, 600);
    if (rawMessage.length < 2) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a message or phone number before sending.',
      });
      return;
    }

    const digits = rawMessage.replace(/\D/g, '');
    const extractedPhone = digits.length >= 10 && digits.length <= 15 ? digits : 'Not provided';

    const ownerNumber = normalizeIndianWhatsAppNumber(
      process.env.OWNER_WHATSAPP_NUMBER || '916382097752'
    );

    const formattedText = [
      '*Quick WhatsApp Message — Zeus Fitness Studio*',
      `Message: ${rawMessage}`,
      ...(extractedPhone !== 'Not provided' ? [`Callback Number: ${extractedPhone}`] : []),
    ].join('\n');

    const deliveredViaCloudApi = await sendViaWhatsAppCloudApi(ownerNumber, formattedText);
    const deliveryMode: 'cloud_api' | 'whatsapp_handoff' = deliveredViaCloudApi
      ? 'cloud_api'
      : 'whatsapp_handoff';

    const record: InquiryRecord = {
      id: crypto.randomUUID(),
      source: 'quick_whatsapp',
      fullName: 'Quick WhatsApp Bar',
      phone: extractedPhone,
      goal: 'General Fitness',
      workoutTime: 'Evening',
      plan: '',
      message: rawMessage,
      createdAt: new Date().toISOString(),
      deliveryMode,
    };

    const { supabaseSaved } = await saveInquiry(record);

    const whatsappUrl = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(formattedText)}`;

    res.status(201).json({
      ok: true,
      inquiryId: record.id,
      deliveryMode,
      supabaseSaved,
      recipientDisplay: '+91 63820 97752',
      whatsappUrl,
    });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Zeus Fitness Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
