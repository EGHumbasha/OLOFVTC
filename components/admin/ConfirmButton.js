'use client';

// A submit button that asks "are you sure?" first.
export default function ConfirmButton({ message = 'Are you sure?', className = 'btn btn-sm btn-outline-danger', children, ...rest }) {
  return (
    <button type="submit" className={className} onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }} {...rest}>
      {children}
    </button>
  );
}
