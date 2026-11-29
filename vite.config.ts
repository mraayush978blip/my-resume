import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

const pages = ['index', 'project-mahaurja', 'project-petricor', 'project-gocanteen', 'project-acroams', 'project-levelone-dev', 'project-levelone-dsa', 'project-mahaurja-erp', 'project-agriverse', 'project-kirtee', 'project-bhavna-arts', 'project-jawahar-mangwani'];

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      input: Object.fromEntries(pages.map(p => [p, resolve(__dirname, `${p}.html`)]))
    }
  }
});
