export type LeadPayload = {
  name: string;
  phone?: string;
  email?: string;
  service: string;
  message: string;
  source: 'contact-form' | 'chatbot';
};

export type LeadResponse = {
  ok: boolean;
  delivered: boolean;
  message: string;
};

export function buildLeadMailto(payload: LeadPayload) {
  const subject = `Service enquiry: ${payload.service}`;
  const body = [
    `Name: ${payload.name}`,
    `Phone: ${payload.phone || 'N/A'}`,
    `Email: ${payload.email || 'N/A'}`,
    `Service: ${payload.service}`,
    '',
    'Message:',
    payload.message || 'N/A',
  ].join('\n');
  return `mailto:habibali2751@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitLead(payload: LeadPayload): Promise<LeadResponse> {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result = (await response.json()) as LeadResponse;
  if (!response.ok || !result.ok) throw new Error(result.message || 'Could not submit your request.');
  return result;
}
