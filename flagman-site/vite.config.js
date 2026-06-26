import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use relative asset URLs so the build works whether deployed at a
  // domain root or under a sub-path.
  base: './',
});
