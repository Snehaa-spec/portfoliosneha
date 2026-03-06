import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import tailwindcss from "@tailwindcss/vite"; // This line is invalid and should be removed or corrected
// https://vite.d ev/config/
export default defineConfig({
  plugins: [react()],
})
