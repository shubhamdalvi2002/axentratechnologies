interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
}

interface ContactPayload {
  fullName?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  projectType?: unknown;
  budget?: unknown;
  timeline?: unknown;
  description?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asCleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as ContactPayload;

  // Honeypot check: return success silently to deter automated spam
  if (asCleanString(body.website, 200).length > 0) {
    res.status(200).json({ ok: true });
    return;
  }

  const fullName = asCleanString(body.fullName, 120);
  const company = asCleanString(body.company, 160);
  const email = asCleanString(body.email, 160);
  const phone = asCleanString(body.phone, 40);
  const service = asCleanString(body.service, 120);
  const projectType = asCleanString(body.projectType, 80);
  const budget = asCleanString(body.budget, 80);
  const timeline = asCleanString(body.timeline, 80);
  const description = asCleanString(body.description, 5000);

  if (!fullName || fullName.length < 2) {
    res.status(400).json({ error: 'Please provide your full name.' });
    return;
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }

  if (!service) {
    res.status(400).json({ error: 'Please select the service you are looking for.' });
    return;
  }

  if (!description || description.length < 20) {
    res.status(400).json({ error: 'Please share at least 20 characters describing your project.' });
    return;
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!resendApiKey || !toEmail || !fromEmail) {
    res.status(501).json({
      code: 'NOT_CONFIGURED',
      error: 'Direct email delivery is not configured yet. Please send via your email client.',
    });
    return;
  }

  const subject = `New Project Inquiry: ${service} — ${fullName}`;
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; color: #1d1d1f; max-width: 640px;">
      <h2 style="margin-bottom: 16px;">New Project Inquiry — Axentra Technologies</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #6e6e73; width: 160px;">Full Name</td><td style="padding: 8px 0;"><strong>${escapeHtml(fullName)}</strong></td></tr>
        <tr><td style="padding: 8px 0; color: #6e6e73;">Email</td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
        ${company ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Company</td><td style="padding: 8px 0;">${escapeHtml(company)}</td></tr>` : ''}
        ${phone ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Phone</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>` : ''}
        <tr><td style="padding: 8px 0; color: #6e6e73;">Service Required</td><td style="padding: 8px 0;">${escapeHtml(service)}</td></tr>
        ${projectType ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Project Type</td><td style="padding: 8px 0;">${escapeHtml(projectType)}</td></tr>` : ''}
        ${budget ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Estimated Budget</td><td style="padding: 8px 0;">${escapeHtml(budget)}</td></tr>` : ''}
        ${timeline ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Timeline</td><td style="padding: 8px 0;">${escapeHtml(timeline)}</td></tr>` : ''}
      </table>
      <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e5e5e7;">
        <p style="color: #6e6e73; font-size: 13px; margin-bottom: 6px;">Project Description</p>
        <p style="white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(description)}</p>
      </div>
    </div>
  `;

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        html,
      }),
    });

    if (!resendResponse.ok) {
      const errText = await resendResponse.text();
      console.error('Resend API error:', resendResponse.status, errText);
      res.status(502).json({
        error: 'Could not deliver message right now. Please try again or use direct email.',
      });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact endpoint error:', err);
    res.status(500).json({ error: 'Unexpected error while sending inquiry.' });
  }
}
