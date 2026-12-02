import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'wireframe-owner', test: /\/src\/content\/karaoke-owner\// },
            { name: 'wireframe-operations', test: /\/src\/content\/operations\// },
            { name: 'wireframe-account', test: /\/src\/content\/account-collaborator\// },
            { name: 'wireframe-admin', test: /\/src\/content\/blink-admin\// },
          ],
        },
      },
    },
  },
})
