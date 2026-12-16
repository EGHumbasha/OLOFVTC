import 'server-only';

// Builds a CSV file. Cells that start with = + - @ get a leading ' so that
// spreadsheet programs do not run them as formulas.
export function toCsv(header, rows) {
  const cell = (v) => {
    let s = v == null ? '' : v instanceof Date ? v.toISOString().replace('T', ' ').slice(0, 16) : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return '﻿' + [header, ...rows].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
}

export function csvResponse(name, body) {
  return new Response(body, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${name}"`,
      'Cache-Control': 'no-store',
    },
  });
}
