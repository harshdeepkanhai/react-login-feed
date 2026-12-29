import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const csp = [
  "default-src 'self'",
  "connect-src 'self' https://jsonplaceholder.typicode.com",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom' },
  preview: {
    headers: { 'Content-Security-Policy': csp, 'X-Content-Type-Options': 'nosniff' },
  },
});