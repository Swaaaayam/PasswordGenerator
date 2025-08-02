import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numAllowed, setNum] = useState(false)
  const [charAllowed, setChar] = useState(false)
  const [pass, setPass] = useState()

  const passRef = useRef(null)

  const passGen = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*_-+="

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPass(pass)

  }, [length, numAllowed, charAllowed, setPass])

  const copyPass = useCallback(() => {
    passRef.current?.select();
    passRef.current?.setSelectionRange(0, max);
    window.navigator.clipboard.writeText(pass)
  }, [pass])

  useEffect(() => {
    passGen()
  }, [length, numAllowed, charAllowed, passGen])

  const getStrength = (password) => {
    let strength = 0;
    if (!password) return "Too Weak";

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[@$!%*?&#^()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) strength++;

    if (strength <= 1) return "Weak";
    else if (strength === 2) return "Moderate";
    else if (strength === 3) return "Strong";
    else return "Very Strong";
  };

  return (
    <>
      <div className='min-h-screen w-full animate-gradient flex items-center justify-center'>
        <div className='w-full max-w-4xl shadow-md rounded-lg px-4 py-3 bg-black bg-opacity-30 backdrop-blur-md'>
          <h1 className='text-white text-center text-4xl mb-4'>Password Generator</h1>
          <div className='flex shadow-md rounded-lg overflow-hidden mb-4'>
            <input
            type='text'
            value={pass}
            className='outline-none w-full py-1 px-3 text-2xl'
            placeholder='Enter your password'
            readOnly
            ref = {passRef}
            />
            <button 
            onClick={copyPass}
            className='bg-black bg-opacity-40 hover:bg-opacity-80 text-white px-3 py-1 shrink-0 text-2xl'>Copy</button>
          </div>
          <div className="mt-2 mb-4">
            <p className={`text-lg font-bold ${
              getStrength(pass) === "Weak" ? "text-red-500" :
              getStrength(pass) === "Moderate" ? "text-yellow-400" :
              getStrength(pass) === "Strong" ? "text-green-500" :
              "text-emerald-400"
            }`}>
              Strength: {getStrength(pass)}
            </p>

            <div className="w-full h-2 rounded bg-gray-300 mt-1">
              <div className={`
                h-full rounded transition-all duration-300
                ${getStrength(pass) === "Weak" ? "w-1/4 bg-red-500" :
                  getStrength(pass) === "Moderate" ? "w-2/4 bg-yellow-400" :
                  getStrength(pass) === "Strong" ? "w-3/4 bg-green-500" :
                  "w-full bg-emerald-400"}
              `}>
              </div>
            </div>
          </div>
          <div className='flex text-2xl gap-x-6'>
            <div className='flex items-center gap-x-1'>
              <input
              type="range"
              min = {6}
              max = {50}
              value={length}
              className='cursor-pointer'
              onChange={(e) => {setLength(e.target.value)}}
              />
              <label className='text-white'>Length: {length}</label>
            </div>
            <div className='flex items-center gap-x-1'>
              <input
              type='checkbox'
              defaultChecked={numAllowed}
              id = "numberInput"
              onChange={() => {
                setNum((prev) => !prev);
              }}
              />
              <label className='text-white' htmlFor='numberInput'>Numbers</label>
            </div>
            <div className='flex items-center gap-x-1'>
              <input
              type='checkbox'
              defaultChecked={charAllowed}
              id = "charrInput"
              onChange={() => {
                setChar((prev) => !prev);
              }}
              />
              <label className='text-white' htmlFor='charInput'>Characters</label>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
