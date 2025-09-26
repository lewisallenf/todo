import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    build:{
      outDir:'build',
    },
    test:{
      globals: true, //Allows using 'describe, 'it', 'expect' without imports
        environment: 'jsdom', // simulates a browser environment
        setupFiles: './src/setupTests.ts', // File for test setup (see below)
        css:true // optional: includes CSS in tests if needed
    }
})
