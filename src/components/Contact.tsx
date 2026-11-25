import { useState, type FormEvent } from 'react';
import { EMAIL } from '../data';
import Icon from './Icon';

const inputCls =
  'w-full rounded-xl border border-white/10 bg-surface-container-high px-space-md py-3.5 font-body-md text-on-surface placeholder:text-on-surface-variant/40 transition-all focus:bg-surface-container-highest focus:border-primary-container focus:outline-none';
const labelCls =
  'mb-1 block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant';
const rowCls =
  'inline-flex items-center gap-space-sm rounded-xl bg-surface-container-high/80 p-space-md transition-colors';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  // No backend: opens the visitor's mail app with the message pre-filled.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-page mx-auto mb-space-xl w-full max-w-7xl px-margin py-space-xl">
      <div className="contact-card relative overflow-hidden rounded-3xl border border-primary-container/25 bg-surface-container-low/90 p-space-xl shadow-2xl backdrop-blur-xl">
        <div className="contact-glow pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-primary-container/10 blur-3xl" />

        <div className="contact-grid relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="contact-info flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="contact-title mb-space-xs font-headline-lg text-[32px] font-bold leading-[38px] text-on-surface">
                Get{' '}
                <span className="text-primary-container drop-shadow-[0_0_15px_rgba(229,9,20,0.5)]">In Touch</span>
              </h2>
              <p className="contact-text mb-space-lg font-body-md text-body-md text-on-surface-variant">
                Let&apos;s work together! Feel free to reach out for high-impact AI/ML projects, research
                partnerships, or engineering roles.
              </p>
              <div className="contact-info-list flex flex-col gap-space-sm">
                <a href={`mailto:${EMAIL}`} className={`contact-info-row ${rowCls} hover:bg-surface-container-highest`}>
                  <Icon name="mail" className="text-[20px] text-primary-container" />
                  <span className="font-body-md text-body-md text-on-surface">{EMAIL}</span>
                </a>
                <div className={`contact-info-row ${rowCls}`}>
                  <Icon name="location_on" className="text-[20px] text-primary-container" />
                  <span className="font-body-md text-body-md text-on-surface">India</span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form flex flex-col gap-space-md lg:col-span-7">
            <div className="contact-form-row grid grid-cols-1 gap-space-md sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={`contact-label ${labelCls}`}>Your Name</label>
                <input
                  id="name"
                  className={`contact-input ${inputCls}`}
                  placeholder="Ruban"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="email" className={`contact-label ${labelCls}`}>Your Email</label>
                <input
                  id="email"
                  type="email"
                  className={`contact-input ${inputCls}`}
                  placeholder="name@domain.com"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className={`contact-label ${labelCls}`}>Your Message</label>
              <textarea
                id="message"
                rows={4}
                className={`contact-message ${inputCls} resize-none`}
                placeholder="Tell me about your project, vision, or timeline..."
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <div className="contact-send-row mt-2 flex justify-end">
              <button
                type="submit"
                className="contact-send-button inline-flex cursor-pointer items-center gap-space-xs rounded-full bg-primary-container px-8 py-3.5 font-label-lg text-label-lg text-on-primary-container shadow-[0_0_20px_rgba(229,9,20,0.5)] transition-all hover:shadow-[0_0_30px_rgba(229,9,20,0.8)] active:scale-[0.98]"
              >
                <span>Send Message</span>
                <Icon name="send" className="text-[18px]" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
