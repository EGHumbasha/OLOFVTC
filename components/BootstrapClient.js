'use client';
import { useEffect } from 'react';

// Bootstrap's JavaScript powers the menu toggle, dropdowns and FAQ accordion.
export default function BootstrapClient() {
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);
  return null;
}
