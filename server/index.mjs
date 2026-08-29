import { createServer } from 'node:http';
import { appendFile, mkdir, readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const dataDirectory = join(root, 'data');
const envPath = join(root, '.env');
if (existsSync(envPath)) loadEnvFile(envPath);
const port = Number(process.env.PORT || 8787);
const adminEmail = process.env.ADMIN_EMAIL || 'habibali2751@gmail.com';

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  response.end(JSON.stringify(payload));
}

function clean(value, maxLength = 2000) {
  return String(value || '').trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return clean(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

async function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.on('data', (chunk) => {
      body += chunk;
      if (body.length > 32_000) reject(new Error('Request is too large.'));
    });
    request.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        reject(new Error('Request body must be valid JSON.'));
      }
    });
    request.on('error', reject);
  });
}

function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

async function deliverLead(lead) {
  if (!smtpConfigured()) return false;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE).toLowerCase() === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  const contact = lead.phone || lead.email;
  await transporter.sendMail({
    disableFileAccess: true,
    disableUrlAccess: true,
    from: process.env.FROM_EMAIL || process.env.SMTP_USER,
    to: adminEmail,
    replyTo: lead.email || undefined,
    subject: `Wadi Al Shrouq website enquiry: ${lead.service}`,
    text: [
      `Name: ${lead.name}`,
      `Phone: ${lead.phone || 'Not supplied'}`,
      `Email: ${lead.email || 'Not supplied'}`,
      `Service: ${lead.service}`,
      `Source: ${lead.source}`,
      '',
      lead.message,
      '',
      `Preferred contact: ${contact}`,
    ].join('\n'),
    html: `
      <h2>New Wadi Al Shrouq website enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(lead.name)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(lead.phone || 'Not supplied')}</p>
      <p><strong>Email:</strong> ${escapeHtml(lead.email || 'Not supplied')}</p>
      <p><strong>Service:</strong> ${escapeHtml(lead.service)}</p>
      <p><strong>Source:</strong> ${escapeHtml(lead.source)}</p>
      <hr />
      <p>${escapeHtml(lead.message).replaceAll('\n', '<br />')}</p>
    `,
  });
  return true;
}

async function handleLead(request, response) {
  try {
    const incoming = await readJsonBody(request);
    const lead = {
      id: crypto.randomUUID(),
      receivedAt: new Date().toISOString(),
      name: clean(incoming.name, 120),
      phone: clean(incoming.phone, 80),
      email: clean(incoming.email, 180),
      service: clean(incoming.service, 180),
      message: clean(incoming.message, 4000),
      source: incoming.source === 'chatbot' ? 'chatbot' : 'contact-form',
    };

    if (!lead.name || (!lead.phone && !lead.email) || !lead.service || !lead.message) {
      sendJson(response, 400, {
        ok: false,
        delivered: false,
        message: 'Please provide your name, phone or email, service, and job details.',
      });
      return;
    }

    await mkdir(dataDirectory, { recursive: true });
    await appendFile(join(dataDirectory, 'leads.ndjson'), `${JSON.stringify(lead)}\n`, 'utf8');

    let delivered = false;
    try {
      delivered = await deliverLead(lead);
    } catch (error) {
      console.error('Lead email delivery failed:', error instanceof Error ? error.message : error);
    }

    sendJson(response, 200, {
      ok: true,
      delivered,
      message: delivered
        ? 'Your request was sent to the Wadi Al Shrouq team.'
        : 'Your request is recorded for the Wadi Al Shrouq team. For a direct conversation, please use WhatsApp.',
    });
  } catch (error) {
    sendJson(response, 400, {
      ok: false,
      delivered: false,
      message: error instanceof Error ? error.message : 'Could not process the request.',
    });
  }
}

async function serveStatic(request, response) {
  if (!existsSync(dist)) {
    sendJson(response, 404, { ok: false, message: 'Frontend build is not available. Run npm run build first.' });
    return;
  }

  const requestPath = decodeURIComponent(new URL(request.url, `http://${request.headers.host}`).pathname);
  const safePath = normalize(requestPath).replace(/^([.][.][/\\])+/, '');
  let filePath = join(dist, safePath === '/' ? 'index.html' : safePath);
  if (!filePath.startsWith(dist)) filePath = join(dist, 'index.html');

  try {
    const fileStat = await stat(filePath);
    if (fileStat.isDirectory()) filePath = join(filePath, 'index.html');
  } catch {
    filePath = join(dist, 'index.html');
  }

  const content = await readFile(filePath);
  response.writeHead(200, {
    'Content-Type': mimeTypes[extname(filePath)] || 'application/octet-stream',
    'Cache-Control': filePath.endsWith('index.html') ? 'no-cache' : 'public, max-age=31536000, immutable',
  });
  response.end(content);
}

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, `http://${request.headers.host}`).pathname;
  if (request.method === 'OPTIONS') {
    response.writeHead(204, { Allow: 'GET,POST,OPTIONS' });
    response.end();
    return;
  }
  if (pathname === '/api/health' && request.method === 'GET') {
    sendJson(response, 200, { ok: true, emailConfigured: smtpConfigured(), adminEmail });
    return;
  }
  if (pathname === '/api/leads' && request.method === 'POST') {
    await handleLead(request, response);
    return;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    sendJson(response, 405, { ok: false, message: 'Method not allowed.' });
    return;
  }
  await serveStatic(request, response);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Wadi Al Shrouq website server running at http://127.0.0.1:${port}`);
  console.log(`Lead email delivery: ${smtpConfigured() ? `configured for ${adminEmail}` : 'not configured; requests will be stored locally'}`);
});
