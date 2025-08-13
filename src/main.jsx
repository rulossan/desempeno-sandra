import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ComponenteDos from './ComponenteDos'
import ComponenteTres from './ComponenteTres'
import ComponenteUno from './ComponenteUno'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComponenteUno />
    <ComponenteTres />
    <section className='seccion-cards'>
      <ComponenteDos />
      <ComponenteDos />
    </section>
  </StrictMode>,
)
