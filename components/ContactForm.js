'use client';
import { useActionState } from 'react';
import { sendContact } from '@/app/actions/public';

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, { ok: false, fields: {} });
  if (state.ok) {
    return (
      <div className="alert alert-success p-4 text-center" role="status">
        <i className="bi bi-check-circle-fill fs-1 d-block mb-2 text-success" />
        <h5>Message Sent!</h5>
        <p className="mb-0">Thank you for reaching out. We will get back to you within 1–2 business days.</p>
        <a href="/contact" className="btn btn-primary mt-3">Send Another</a>
      </div>
    );
  }
  const f = state.fields || {};
  return (
    <form action={action} noValidate>
      {state.errors?.length > 0 && (
        <div className="alert alert-danger" role="alert"><ul className="mb-0 ps-3">{state.errors.map((e) => <li key={e}>{e}</li>)}</ul></div>
      )}
      <input type="text" name="website" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="row g-3">
        <div className="col-md-6"><div className="form-floating"><input type="text" name="name" className="form-control" id="name" placeholder="Your Name" required defaultValue={f.name} /><label htmlFor="name">Your Name</label></div></div>
        <div className="col-md-6"><div className="form-floating"><input type="email" name="email" className="form-control" id="email" placeholder="Your Email" required defaultValue={f.email} /><label htmlFor="email">Your Email</label></div></div>
        <div className="col-md-6"><div className="form-floating"><input type="tel" name="phone" className="form-control" id="phone" placeholder="Phone (optional)" defaultValue={f.phone} /><label htmlFor="phone">Phone (optional)</label></div></div>
        <div className="col-md-6"><div className="form-floating"><input type="text" name="subject" className="form-control" id="subject" placeholder="Subject" required defaultValue={f.subject} /><label htmlFor="subject">Subject</label></div></div>
        <div className="col-12"><div className="form-floating"><textarea className="form-control" name="message" id="message" placeholder="Message" style={{ height: 150 }} required defaultValue={f.message} /><label htmlFor="message">Message</label></div></div>
        <div className="col-12"><button type="submit" className="btn btn-primary py-3 px-5" disabled={pending}>{pending ? 'Sending…' : 'Send Message'}</button></div>
      </div>
    </form>
  );
}
