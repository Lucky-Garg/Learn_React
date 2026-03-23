import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
function MyApp(){
  return (
    <div>
      <h1>Custom React App</h1>
    </div>
  )
}
const createElement = React.createElement(
    'a',
    {href: 'https://google.com' , target:'_blank'},
    'click me to visit google'
)
createRoot(document.getElementById('root')).render(
    <App />
    // createElement
)
