import { defineConfig } from 'vite'
export default defineConfig({
  server: { port: 3000 },
    test: {
    exclude: [
      'node_modules/**',
      'dist/**',
      '**/types.ts', 
      '**/*.test-d.ts'
    ]
  }
})