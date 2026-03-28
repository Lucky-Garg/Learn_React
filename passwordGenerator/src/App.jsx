import { useState , useCallback ,useEffect , useRef} from 'react'


function App() {

  const[length , setLength]  = useState(8);
  const[number , setNumber]  = useState(false);
  const[char , setChar]  = useState(false);
  const[password , setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGen = useCallback(() => {

      let pass = ""
      let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

      if(number){
        str += "0123456789"
      }
      if(char){
        str += "~!@#$%^&*()+[]{}=-_><"
      }
      for (let i = 0; i < length; i++) {
        let char = Math.floor(Math.random() * str.length+1)
        pass += str.charAt(char)
      }
      setPassword(pass)

  } ,[length , number , char])

  const copyPass = useCallback(() => {
    window.navigator.clipboard.writeText(password)
  },[password]);

  useEffect(() => {
    passwordGen()
  } , [length,number,char])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md
      rounded-lg px-4 my-8 text-orange-500 bg-gray-800'>
        <h1 className='text-white text-center'>Password generator</h1>
        <div className='flex shadow rounded-lg
        overflow-hidden mb-4'>
          <input type="text" 
          value={password} 
          className='outline-none w-full py-1 px-3'
          placeholder='password'
          readOnly
          ref={passwordRef}/>
          <button
          onClick={copyPass}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium
          px-4 py-2 transition-all duration-200 active:scale-95" 
          >Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range" 
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => {setLength(e.target.value)}}
            />
            <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox" 
            defaultChecked={number}
            id ="numberInput"
            onChange={() => {setNumber((prev) => !prev);}}
            />
            <label htmlFor='numberInput'>Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox" 
            defaultChecked={char}
            id ="CharInput"
            onChange={() => {setChar((prev) => !prev);}}
            />
            <label htmlFor='characterInput'>Characters</label>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
