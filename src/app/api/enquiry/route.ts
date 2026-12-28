import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { COMPANY } from '@/data/company';

const enquirySchema = z.object({
  type: z.enum(['quote', 'general', 'dealer', 'become-dealer', 'bulk', 'technical', 'careers']),
  name: z.string().min(2, 'Name is required').max(120),
  phone: z
    .string()
    .min(8, 'Enter a valid mobile number')
    .max(20)
    .regex(/^[+\d\s\-()]+$/, 'Invalid phone characters'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  company: z.string().max(160).optional(),
  customerType: z.string().max(80).optional(),
  state: z.string().max(80).optional(),
  district: z.string().max(80).optional(),
  city: z.string().max(80).optional(),
  pincode: z.string().max(10).optional(),
  grade: z.string().max(40).optional(),
  diameters: z.array(z.string().max(12)).max(10).optional(),
  quantityMt: z.string().max(40).optional(),
  deliveryDate: z.string().max(30).optional(),
  message: z.string().max(2000).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Privacy consent is required' }),
  }),
  website: z.string().max(0).optional(), // honeypot
});

// Simple best-effort in-memory rate limit (per IP, 8 requests / 10 minutes)
const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= 8) return false;
  entry.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many submissions. Please wait a few minutes or call our sales desk directly.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstErr = parsed.error.issues[0]?.message || 'Validation failed';
    return NextResponse.json({ error: firstErr }, { status: 400 });
  }

  const data = parsed.data;
  const referenceId = `IND-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ENQUIRY_TO_EMAIL || COMPANY.email;
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL || 'website@indrolasteel.in';

  if (resendKey) {
    try {
      const lines = [
        `Reference: ${referenceId}`,
        `Enquiry Type: ${data.type}`,
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email || '-'}`,
        `Company: ${data.company || '-'}`,
        `Customer Type: ${data.customerType || '-'}`,
        `Location: ${[data.city, data.district, data.state, data.pincode].filter(Boolean).join(', ') || '-'}`,
        `Grade: ${data.grade || '-'}`,
        `Diameters: ${data.diameters?.join(', ') || '-'}`,
        `Quantity (MT): ${data.quantityMt || '-'}`,
        `Expected Delivery: ${data.deliveryDate || '-'}`,
        `Message: ${data.message || '-'}`,
      ];

      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: `[Indrola Website] ${data.type.toUpperCase()} — ${data.name} (${referenceId})`,
          text: lines.join('\n'),
        }),
      });

      if (mailRes.ok) {
        return NextResponse.json({
          referenceId,
          delivered: true,
          mode: 'email',
          message: `Thank you, ${data.name}. Your enquiry has been sent to our Coimbatore desk. Reference: ${referenceId}.`,
        });
      }
    } catch {
      // Fall through to honest unconfigured/fallback notice below
    }
  }

  // Honest fallback — never claim email was delivered when credentials are unset
  console.info('[INDROLA_ENQUIRY_PENDING_EMAIL_CONFIG]', {
    referenceId,
    type: data.type,
    name: data.name,
    phone: data.phone,
    district: data.district,
    grade: data.grade,
  });

  return NextResponse.json({
    referenceId,
    delivered: false,
    mode: 'pending_integration',
    message: `Your enquiry details passed validation and were assigned reference ${referenceId}. Outbound email delivery requires RESEND_API_KEY configuration in production.`,
  });
}
