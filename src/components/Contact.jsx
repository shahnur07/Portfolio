import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { profileData, socialLinks } from '../data/portfolioData.js';
import { SocialIcon } from './Icons.jsx';
import { Reveal } from './Reveal.jsx';

const INITIAL_FORM = { name: '', email: '', message: '' };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Replace with your free key from https://web3forms.com (or set VITE_WEB3FORMS_KEY in .env)
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY';

function formatWhatsAppUrl(rawPhone, defaultCountryCode = '880') {
  if (!rawPhone) return '';
  let digits = String(rawPhone).replace(/\D/g, '');
  if (!digits) return '';

  // Convert local leading-0 numbers (e.g. 017xxxxxxxx) into international format
  if (digits.startsWith('0') && defaultCountryCode) {
    digits = `${defaultCountryCode}${digits.slice(1)}`;
  }

  const text = encodeURIComponent(
    "Hi Shahnur, I found your portfolio and would like to connect."
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState('');

  const isSubmitting = status.type === 'submitting';
  const whatsappUrl = formatWhatsAppUrl(profileData.phone, '880');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyValue = async (fieldKey, textToCopy, fallbackHref) => {
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedField(fieldKey);
      window.setTimeout(() => {
        setCopiedField((current) => (current === fieldKey ? '' : current));
      }, 2000);
    } catch {
      if (fallbackHref) {
        window.location.href = fallbackHref;
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silently ignore automated spam bots that fill the hidden honeypot field
    if (event.currentTarget.elements.botcheck?.checked) {
      setFormData(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Thanks for reaching out! Your message has been sent.',
      });
      return;
    }

    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      setStatus({
        type: 'error',
        message: 'Please fill out all fields before sending.',
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmed.email)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setStatus({
        type: 'error',
        message: 'Contact form is not configured yet. Please email me directly.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: '' });

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: trimmed.name,
          email: trimmed.email,
          message: trimmed.message,
          subject: `New Portfolio Message from ${trimmed.name}`,
          from_name: 'Shahnur Portfolio',
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send message right now.');
      }

      setFormData(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Thanks for reaching out! Your message has been sent.',
      });
    } catch (error) {
      const errorMessage =
        error.name === 'AbortError'
          ? 'Request timed out. Please try again or email me directly.'
          : error.message || 'Something went wrong. Please email me directly.';

      setStatus({ type: 'error', message: errorMessage });
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">03 / CONTACT</span>
            <h2 className="section-title">Let&apos;s build something together</h2>
            <p className="section-subtitle">
              Have a project in mind, a full-stack role to discuss, or just want to say hello? Drop
              a message and I&apos;ll get back to you promptly.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={60}>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-item__icon">
                  <Mail size={19} aria-hidden="true" />
                </span>
                <div className="contact-item__body">
                  <span className="contact-item__label">Email</span>
                  <a href={`mailto:${profileData.email}`} className="contact-item__value">
                    {profileData.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() =>
                    handleCopyValue('email', profileData.email, `mailto:${profileData.email}`)
                  }
                  aria-label="Copy email address"
                  title={copiedField === 'email' ? 'Copied!' : 'Copy email'}
                >
                  {copiedField === 'email' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              {profileData.phone && (
                <>
                  <div className="contact-item">
                    <span className="contact-item__icon">
                      <Phone size={19} aria-hidden="true" />
                    </span>
                    <div className="contact-item__body">
                      <span className="contact-item__label">Phone</span>
                      <a
                        href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                        className="contact-item__value"
                      >
                        {profileData.phone}
                      </a>
                    </div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() =>
                        handleCopyValue(
                          'phone',
                          profileData.phone,
                          `tel:${profileData.phone.replace(/\s+/g, '')}`
                        )
                      }
                      aria-label="Copy phone number"
                      title={copiedField === 'phone' ? 'Copied!' : 'Copy phone'}
                    >
                      {copiedField === 'phone' ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>

                  {whatsappUrl && (
                    <div className="contact-item">
                      <span className="contact-item__icon">
                        <MessageCircle size={19} aria-hidden="true" />
                      </span>
                      <div className="contact-item__body">
                        <span className="contact-item__label">WhatsApp</span>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="contact-item__value"
                        >
                          {profileData.phone}
                        </a>
                      </div>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="copy-btn"
                        aria-label="Chat on WhatsApp"
                        title="Chat on WhatsApp"
                      >
                        <ExternalLink size={15} />
                      </a>
                    </div>
                  )}
                </>
              )}

              {profileData.location && (
                <div className="contact-item">
                  <span className="contact-item__icon">
                    <MapPin size={19} aria-hidden="true" />
                  </span>
                  <div className="contact-item__body">
                    <span className="contact-item__label">Location</span>
                    <span className="contact-item__value">{profileData.location}</span>
                  </div>
                </div>
              )}

              <div className="contact-socials">
                <p className="contact-socials__label">Connect elsewhere</p>
                <div className="hero__socials">
                  {socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={`social-pill social-pill--${social.id}`}
                      aria-label={social.name}
                      title={social.name}
                    >
                      <SocialIcon id={social.id} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {/* Hidden spam trap for bots */}
              <input
                type="checkbox"
                name="botcheck"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, timeline, or idea..."
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  required
                />
              </div>

              {status.type === 'success' && (
                <div className="form-alert form-alert--success" role="status">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="form-alert form-alert--error" role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn--primary form-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={17} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;