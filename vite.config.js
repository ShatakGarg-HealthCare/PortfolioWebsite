import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => {
  // Local dev serves cleanly at '/'.
  // GitHub Actions builds with '/portfolio/' for GitHub Pages (https://<username>.github.io/portfolio/).
  // Standard local production builds default to './' so assets resolve at both root and subpath hosts.
  const base =
    command === 'serve'
      ? '/'
      : process.env.VITE_BASE_PATH || (process.env.GITHUB_ACTIONS ? '/portfolio/' : './');

  return {
    base,
    plugins: [react(), tailwindcss()],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
