import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { ItemCounter } from './shopping-cart/ItemCounter';

createRoot(document.getElementById('root')!).render(
  <StrictMode>    
    <ItemCounter productName='Nintendo Switch 2' quantity={1}/>
    <ItemCounter productName='Play Station 5' quantity={2}/>
    <ItemCounter productName='NoteBook Olidata' quantity={3}/>
  </StrictMode>,
)
