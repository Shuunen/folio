import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Demo } from './demo.tsx'
import './styles.css'

const rootElement = document.querySelector('#root')
if (rootElement === null) throw new Error('Root element not found')
createRoot(rootElement).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
