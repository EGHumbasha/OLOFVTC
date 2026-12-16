export default function PolicyContact({ s }) {
  return (
    <p>
      <strong>{s.school_name}</strong><br />
      {s.school_address}, Zimbabwe<br />
      Email: <a href={`mailto:${s.school_email}`}>{s.school_email}</a><br />
      Phone: {s.school_phone}
    </p>
  );
}
