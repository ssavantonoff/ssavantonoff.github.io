import { existsSync } from 'node:fs';
import { URL } from 'node:url';
import { defineConfig } from 'vite';
import { resumes } from './src/data/profile.ts';

const resumeFiles = resumes
  .map(({ filename }) => filename)
  .filter((name) => existsSync(new URL(`./public/resumes/${name}`, import.meta.url)));

export default defineConfig({
  base: '/',
  define: {
    AVAILABLE_RESUMES: JSON.stringify(resumeFiles),
  },
});
