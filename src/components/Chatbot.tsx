import { useMemo, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Bot, CheckCircle2, MessageSquareText, Sparkles, X } from 'lucide-react';
import { buildLeadMailto, submitLead, type LeadPayload } from '../api';
import { allServices, company, serviceCategories } from '../data';

type Message = { id: number; role: 'assistant' | 'user'; text: string };
type LeadStep = 'idle' | 'name' | 'contact' | 'service' | 'details' | 'submitting' | 'done';

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'assistant',
    text: 'Welcome to Wadi Al Shrouq. Ask about a licensed service, company registration or the Hor Al Anz office. I can also prepare a site-assessment request.',
  },
];

function answerCompanyQuestion(input: string) {
  const query = input.toLowerCase();
  const matchedService = allServices.find((item) =>
    item.name.toLowerCase().split(/\s|&/).filter((word) => word.length > 4).some((word) => query.includes(word)),
  );

  if (matchedService) {
    return `${matchedService.name} is part of ${matchedService.category}. ${matchedService.description} I can collect your details for an itemised quotation.`;
  }
  if (/service|what do you do|offer|trade/.test(query)) {
    return `Wadi Al Shrouq is licensed for seven activities: ${serviceCategories.map((item) => item.name).join(', ')}.`;
  }
  if (/hour|open|emergency|response|available/.test(query)) {
    return `The published contact channel is ${company.primaryPhone}. You can also send the scope and location by WhatsApp.`;
  }
  if (/where|address|office|location|deira/.test(query)) {
    return `The registered Wadi Al Shrouq office is at ${company.address}. Makani number: ${company.makani}.`;
  }
  if (/phone|call|whatsapp|contact|email/.test(query)) {
    return `Call or WhatsApp ${company.primaryPhone}, or email ${company.email}.`;
  }
  if (/license|licensed|register|chamber|certif/.test(query)) {
    return `Wadi Al Shrouq is a Dubai-licensed single-owner LLC. Trade licence ${company.license}, commercial register ${company.commercialRegister}, chamber membership ${company.chamberMembership}.`;
  }
  if (/price|cost|quote|quotation|estimate/.test(query)) {
    return 'Pricing depends on the site condition, quantity and required finish. Choose “Request an assessment” below and I will collect the details for the team.';
  }
  if (/project|portfolio|recent|process|tiling|fit-out/.test(query)) {
    return 'The Work Method page shows typical service sequences rather than client project claims. It covers site review, scope confirmation, coordinated work and handover.';
  }
  if (/hello|hi|hey|good morning|good evening/.test(query)) {
    return 'Hello. Tell me what needs attention and where the site is, and I will point you to the closest licensed Wadi Al Shrouq activity.';
  }
  return 'Wadi Al Shrouq handles cooling and ventilation, plumbing, electrical fittings, tiling, false ceilings and light partitions, painting, and plaster works. Describe the job and I will identify the closest activity.';
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [step, setStep] = useState<LeadStep>('idle');
  const [lead, setLead] = useState<Partial<LeadPayload>>({ source: 'chatbot' });
  const [error, setError] = useState('');
  const [mailFallbackUrl, setMailFallbackUrl] = useState('');
  const idRef = useRef(2);
  const scrollRef = useRef<HTMLDivElement>(null);

  const placeholder = useMemo(() => {
    if (step === 'name') return 'Your full name';
    if (step === 'contact') return 'Phone or email';
    if (step === 'service') return 'Service or type of work';
    if (step === 'details') return 'Location and job details';
    return 'Ask Wadi Al Shrouq';
  }, [step]);

  function addMessage(role: Message['role'], text: string) {
    setMessages((current) => [...current, { id: idRef.current++, role, text }]);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }));
  }

  function beginLead() {
    setError('');
    setMailFallbackUrl('');
    setStep('name');
    addMessage('assistant', 'I will prepare a concise request for the Wadi Al Shrouq team. What is your full name?');
  }

  async function handleMessage(raw: string) {
    const value = raw.trim();
    if (!value || step === 'submitting') return;
    addMessage('user', value);
    setInput('');
    setError('');

    if (step === 'name') {
      setLead((current) => ({ ...current, name: value }));
      setStep('contact');
      addMessage('assistant', 'What phone number or email should the team use to reach you?');
      return;
    }
    if (step === 'contact') {
      const isEmail = value.includes('@');
      setLead((current) => ({ ...current, [isEmail ? 'email' : 'phone']: value }));
      setStep('service');
      addMessage('assistant', 'Which service or type of technical work do you need?');
      return;
    }
    if (step === 'service') {
      setLead((current) => ({ ...current, service: value }));
      setStep('details');
      addMessage('assistant', 'Finally, describe the job and include the Dubai location or area if you know it.');
      return;
    }
    if (step === 'details') {
      const payload = { ...lead, message: value } as LeadPayload;
      setStep('submitting');
      addMessage('assistant', 'Sending your request to the Wadi Al Shrouq team now.');
      try {
        const result = await submitLead(payload);
        if (!result.delivered) setMailFallbackUrl(buildLeadMailto(payload));
        setStep('done');
        addMessage('assistant', `Your request is recorded. For a direct conversation, WhatsApp ${company.primaryPhone}.`);
      } catch (submitError) {
        setStep('details');
        setError(submitError instanceof Error ? submitError.message : 'Could not send the request.');
        addMessage('assistant', `I could not complete the delivery. You can still WhatsApp ${company.primaryPhone} or email ${company.email}.`);
      }
      return;
    }

    if (/quote|quotation|book|site visit|get started/.test(value.toLowerCase())) {
      beginLead();
      return;
    }
    setTimeout(() => addMessage('assistant', answerCompanyQuestion(value)), 140);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void handleMessage(input);
  }

  return (
    <>
      <button
        className={`chat-launcher ${open ? 'chat-launcher--open' : ''}`}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close Wadi Al Shrouq assistant' : 'Open Wadi Al Shrouq assistant'}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <MessageSquareText size={23} />}
        {!open && <span>Ask Wadi</span>}
      </button>
      <AnimatePresence>
        {open && (
          <motion.section
            className="chat-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            aria-label="Wadi Al Shrouq company assistant"
          >
            <header className="chat-panel__header">
              <div className="chat-avatar"><Bot size={21} /></div>
              <div>
                <strong>Wadi Assistant</strong>
                <span><i />Licensed services & enquiries</span>
              </div>
              <Sparkles size={18} aria-hidden="true" />
            </header>
            <div className="chat-panel__messages" ref={scrollRef} aria-live="polite">
              {messages.map((message) => (
                <div key={message.id} className={`chat-message chat-message--${message.role}`}>
                  {message.text}
                </div>
              ))}
              {step === 'done' && (
                <>
                  <div className="chat-complete"><CheckCircle2 size={18} /> Request captured</div>
                  {mailFallbackUrl && <a className="chat-mail-fallback" href={mailFallbackUrl}>Send a copy by email</a>}
                </>
              )}
            </div>
            {step === 'idle' && (
              <div className="chat-quick-actions">
                <button type="button" onClick={beginLead}>Request an assessment</button>
                <button type="button" onClick={() => void handleMessage('What services do you offer?')}>Services</button>
                <button type="button" onClick={() => void handleMessage('Where is your office?')}>Office location</button>
              </div>
            )}
            {error && <p className="chat-error">{error}</p>}
            <form className="chat-panel__input" onSubmit={onSubmit}>
              <label className="sr-only" htmlFor="wadi-chat-input">{placeholder}</label>
              <input
                id="wadi-chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={placeholder}
                disabled={step === 'submitting' || step === 'done'}
                autoComplete="off"
              />
              <button type="submit" aria-label="Send message" disabled={!input.trim() || step === 'submitting' || step === 'done'}>
                <ArrowUp size={19} />
              </button>
            </form>
            <p className="chat-privacy">Details are used only to respond to your enquiry.</p>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
