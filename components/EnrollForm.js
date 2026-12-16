'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { sendEnrollment } from '@/app/actions/public';

export default function EnrollForm({ courses, preselect }) {
  const [state, action, pending] = useActionState(sendEnrollment, { ok: false, fields: { course: preselect } });
  if (state.ok) {
    return (
      <div className="alert alert-success text-center p-4" role="status">
        <i className="bi bi-check-circle-fill fs-1 d-block mb-2 text-success" />
        <h5>Application Submitted!</h5>
        <p className="mb-0">Thank you. Our admissions team will be in touch shortly. If you gave a working email address, a confirmation is on its way.</p>
        <Link href="/" className="btn btn-primary mt-3">Back to Home</Link>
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
        <div className="col-md-6"><label className="form-label" htmlFor="firstName">First Name <span className="text-danger">*</span></label><input id="firstName" type="text" className="form-control" name="firstName" defaultValue={f.firstName} required autoComplete="given-name" /></div>
        <div className="col-md-6"><label className="form-label" htmlFor="lastName">Last Name <span className="text-danger">*</span></label><input id="lastName" type="text" className="form-control" name="lastName" defaultValue={f.lastName} required autoComplete="family-name" /></div>
        <div className="col-md-6"><label className="form-label" htmlFor="email">Email Address <span className="text-danger">*</span></label><input id="email" type="email" className="form-control" name="email" defaultValue={f.email} required placeholder="your@email.com" autoComplete="email" /></div>
        <div className="col-md-6"><label className="form-label" htmlFor="phone">Phone Number <span className="text-danger">*</span></label><input id="phone" type="tel" className="form-control" name="phone" defaultValue={f.phone} required placeholder="+263 7XX XXX XXX" autoComplete="tel" /></div>
        <div className="col-md-6"><label className="form-label" htmlFor="dob">Date of Birth</label><input id="dob" type="date" className="form-control" name="dob" defaultValue={f.dob} /></div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="gender">Gender</label>
          <select id="gender" className="form-select" name="gender" defaultValue={f.gender || ''}>
            <option value="">Select...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other / Prefer not to say</option>
          </select>
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="course">Course <span className="text-danger">*</span></label>
          <select id="course" className="form-select" name="course" required defaultValue={courses.includes(f.course) ? f.course : ''}>
            <option value="" disabled>Select a Course</option>
            {courses.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-12"><label className="form-label" htmlFor="address">Home Address <span className="text-danger">*</span></label><textarea id="address" className="form-control" name="address" rows={3} required defaultValue={f.address} autoComplete="street-address" /></div>
        <div className="col-12 text-center mt-2"><button type="submit" className="btn btn-primary py-3 px-5 fs-5" disabled={pending}>{pending ? 'Submitting…' : <>Submit Application <i className="fa fa-arrow-right ms-2" /></>}</button></div>
      </div>
    </form>
  );
}
