import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color , setColor] = useState("black")

  return (
    <div className="w-full h-screen duration-200"
    style={{backgroundColor:color}}
    >
      <div className='fixed flex flex-wrap
      justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center
        gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
          <button 
          onClick={() => setColor("#CD5C5C")}
          className='outline-none px-4 py-1 rounded-full
          text-white shadow-lg'
          style={{backgroundColor: "#CD5C5C"}}>Red</button>


          <button 
          onClick={() => setColor("#90EE90")}
          className='outline-none px-4 py-1 rounded-full
          text-white shadow-lg'
          style={{backgroundColor: "#90EE90"}}>Green</button>


          <button
          onClick={() => setColor("powderblue")}
          className='outline-none px-4 py-1 rounded-full
          text-white shadow-lg'
          style={{backgroundColor: "powderblue"}}>PowderBlue</button>


          <button
          onClick={() => setColor("beige")}
          className='outline-none px-4 py-1 rounded-full
          text-black shadow-lg'
          style={{backgroundColor: "beige"}}>Beige</button>


          <button 
          onClick={() => setColor("lavender")}
          className='outline-none px-4 py-1 rounded-full
          text-black shadow-lg'
          style={{backgroundColor: "lavender"}}>Lavender</button>

          <button 
          onClick={() => setColor("brown")}
          className='outline-none px-4 py-1 rounded-full
          text-white shadow-lg'
          style={{backgroundColor: "brown"}}>Brown</button>

          <button 
          onClick={() => setColor("Khaki")}
          className='outline-none px-4 py-1 rounded-full
          text-white shadow-lg'
          style={{backgroundColor: "Khaki"}}>Khaki</button>

          <button 
          onClick={() => setColor("#ACE1AF")}
          className='outline-none px-4 py-1 rounded-full
          text-white shadow-lg'
          style={{backgroundColor: "#ACE1AF"}}>Celadon</button>
        </div>
      </div>
    </div>

  )
}

export default App
