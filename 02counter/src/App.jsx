import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  // useState give value in array format in which at 0 idx
  // it represent the value and at 1 it represnt the func rel to it...
  //  we can give any name it no comp to give setCounter

  let [counter , setCounter] = useState(15)

  const addValue = () =>{
    console.log("clicked" , counter);
    // counter = counter + 1;
    setCounter(counter+1);
  }
  const removeValue = () =>{
    counter = counter - 1;
    if(counter <= 0){
      console.log("Dont take the counter to less than 0");
      counter = 0;
    }
    setCounter(counter);
  }
  return (
    <>
      <h1>Hello React</h1>
      <h2>counter value: {counter}</h2>

      <button 
      onClick ={addValue}
      >Add value</button>
      <br />
      <button
      onClick={removeValue}
      >remove value</button>
    </>
  )
}

export default App
