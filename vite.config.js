import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({ 
    base: 'https://github.com/ajtarazonas-25/Reserva-de-espacios',
    plugins: [vue()] 
})
