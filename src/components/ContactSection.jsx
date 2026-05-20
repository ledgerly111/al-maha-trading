import { Mail, Phone } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const contacts = [
  {
    label: 'Phone',
    value: '0553322107',
    href: 'tel:0553322107',
    Icon: Phone,
  },
  {
    label: 'Phone',
    value: '0559108386',
    href: 'tel:0559108386',
    Icon: Phone,
  },
  {
    label: 'Email',
    value: 'almahatradingfujairah@gmail.com',
    href: 'mailto:almahatradingfujairah@gmail.com',
    Icon: Mail,
  },
];

export default function ContactSection() {
  const sectionRef = useScrollReveal(0.1);

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-inner">
        <div className="contact-heading reveal">
          <span className="heading-line" />
          <h2>Contact Us</h2>
        </div>

        <div className="contact-grid">
          {contacts.map(({ label, value, href, Icon }, index) => (
            <a
              className="contact-card reveal card-reveal"
              href={href}
              key={value}
              style={{ '--reveal-index': index }}
            >
              <span className="contact-icon" aria-hidden="true">
                <Icon size={24} strokeWidth={2.2} />
              </span>
              <span className="contact-label">{label}</span>
              <span className="contact-value">{value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
