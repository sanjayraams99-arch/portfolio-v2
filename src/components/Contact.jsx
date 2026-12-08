import { useState } from 'react';
import { contact, site } from '../content';
import { useReveal } from '../useReveal';
import { gmailCompose, gmailLink } from '../mail';

export default function Contact() {
  const ref = useReveal();
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    // Hidden spam trap — real visitors never fill this in.
    if (String(data.get('_honey') || '').trim()) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `New project enquiry from ${name}`,
          _replyto: email,
        }),
      });
      if (!response.ok) throw new Error('Delivery failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  const subject = 'New project enquiry';
  const fallback = gmailCompose(site.email, subject);

  return (
    <section className="section" id="contact">
      <div className="container section__grid" ref={ref} data-reveal>
        <div className="section__head">
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 className="section__title">{contact.heading}</h2>
          <p className="section__lead">{contact.body}</p>

          <a className="contact__mail" href={gmailLink(site.email)} target="_blank" rel="noreferrer">
            {site.email}
          </a>
          <p className="contact__phone">
            <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>{site.phone}</a>
          </p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <input
            className="form__honey"
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <label className="field">
            <span>Your name</span>
            <input name="name" type="text" autoComplete="name" required placeholder="Jamie Chen" />
          </label>

          <label className="field">
            <span>Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="jamie@company.com"
            />
          </label>

          <label className="field">
            <span>What do you need?</span>
            <textarea
              name="message"
              rows="5"
              required
              placeholder="A short description of the project, timeline and budget if you have one."
            />
          </label>

          <button className="btn btn--block" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>

          {status === 'sent' ? (
            <p className="form__note form__note--ok" role="status">
              Thanks — your message is on its way to {site.email}.
            </p>
          ) : status === 'error' ? (
            <p className="form__note form__note--error" role="alert">
              Delivery failed. You can still{' '}
              <a href={fallback} target="_blank" rel="noreferrer">
                email me through Gmail
              </a>
              .
            </p>
          ) : (
            <p className="form__note">{contact.formNote}</p>
          )}
        </form>
      </div>
    </section>
  );
}
