import { MessageCircleMore, Phone } from 'lucide-react';
import { company } from '../data';

export function ContactWidgets() {
  return (
    <div className="contact-widgets" aria-label="Quick contact">
      <a
        className="contact-widget contact-widget--phone"
        href={`tel:${company.primaryPhoneHref}`}
        aria-label={`Call Wadi Al Shrouq on ${company.primaryPhone}`}
        data-tooltip="Call Wadi Al Shrouq"
      >
        <Phone size={22} strokeWidth={2} />
      </a>
      <a
        className="contact-widget contact-widget--whatsapp"
        href={company.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Open WhatsApp chat with Wadi Al Shrouq"
        data-tooltip="WhatsApp Wadi Al Shrouq"
      >
        <MessageCircleMore size={23} strokeWidth={2} />
      </a>
    </div>
  );
}
