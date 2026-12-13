import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import '@fontsource-variable/nunito-sans'
import '@/styles/globals.css'
import { App } from '@/app/App'

registerSW({ immediate: true })

const container = document.getElementById('root')
if (!container) throw new Error('Elemen #root tidak ditemukan.')

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
