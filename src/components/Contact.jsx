import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Facebook, Github, Send } from 'lucide-react';

const EMAIL = 'christian.isiderio101@gmail.com';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Software development opportunity',
    message: '',
  });
  const [submitted, setSubmitted] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
    );
    const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY;

    let sent = false;
    if (web3formsKey) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: formData.name,
            email: formData.email,
            subject: `[Portfolio Inquiry] ${formData.subject}`,
            message: formData.message,
            from_name: `${formData.name} (Portfolio Inquiry)`,
          }),
        });
        const result = await response.json();
        sent = response.ok && result.success;
      } catch {
        // Fall back to the visitor's email app if the form service is offline.
      }
    }

    if (!sent) window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(sent ? 'sent' : 'prepared');
    setIsSubmitting(false);
    if (sent) setFormData({
      name: '',
      email: '',
      subject: 'Software development opportunity',
      message: '',
    });
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="section grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div>
        <h2>Get in touch</h2>
        <p className="copy mt-4 max-w-sm">
          I’m open to junior software development roles and collaborative projects.
        </p>
        <div className="mt-5 flex items-center gap-1">
          <a href={`mailto:${EMAIL}`} className="break-words text-[0.9375rem] font-medium underline decoration-zinc-300 dark:decoration-zinc-600 underline-offset-4 hover:decoration-[#fa5329]">
            {EMAIL}
          </a>
          <button type="button" className="icon-btn" onClick={copyEmail} aria-label={copied ? 'Email copied' : 'Copy email address'}>
            {copied ? <Check size={17} /> : <Copy size={17} />}
          </button>
        </div>
        <div className="flex gap-6">
          <a href="https://github.com/kirisu111503" target="_blank" rel="noreferrer" className="text-link">
            <Github size={17} /> GitHub <ArrowUpRight size={15} />
          </a>
          <a href="https://www.facebook.com/christ111503" target="_blank" rel="noreferrer" className="text-link">
            <Facebook size={17} /> Facebook <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      {submitted ? (
        <div role="status" className="space-y-3">
          <h3>{submitted === 'sent' ? 'Message sent' : 'Finish in your email app'}</h3>
          <p className="copy">
            {submitted === 'sent' ? 'Thanks for getting in touch.' : 'Send the draft in your email app. If it didn’t open, you can copy your message from the form.'}
          </p>
          <button type="button" onClick={() => setSubmitted('')} className="text-link">
            {submitted === 'sent' ? 'Send another message' : 'Back to form'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-5 text-sm font-medium sm:grid-cols-2">
          <label>Name
            <input required autoComplete="name" className="field" value={formData.name}
              onChange={event => setFormData({ ...formData, name: event.target.value })} />
          </label>
          <label>Email
            <input required type="email" autoComplete="email" className="field" value={formData.email}
              onChange={event => setFormData({ ...formData, email: event.target.value })} />
          </label>
          <label className="sm:col-span-2">Subject
            <input required className="field" value={formData.subject}
              onChange={event => setFormData({ ...formData, subject: event.target.value })} />
          </label>
          <label className="sm:col-span-2">Message
            <textarea required rows={4} className="field resize-y" value={formData.message}
              onChange={event => setFormData({ ...formData, message: event.target.value })} />
          </label>
          <button type="submit" disabled={isSubmitting} className="btn-primary justify-self-start sm:col-span-2">
            {isSubmitting ? 'Preparing message…' : 'Send message'} <Send size={16} />
          </button>
        </form>
      )}
    </section>
  );
}
