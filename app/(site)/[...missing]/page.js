import { notFound } from 'next/navigation';

// Any unknown address inside the public site shows the 404 page with the
// normal menu and footer around it.
export default function Missing() {
  notFound();
}
