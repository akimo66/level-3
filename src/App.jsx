import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'
function App() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setTime(prev => prev + 1)
    }, 1000);

    return () => clearInterval(interval)
  }, [isRunning])

  const minutes = Math.floor(time / 60)
  const seconds = time % 60


  return (
    <>
      <h1>{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}</h1>
      <button onClick={() => setIsRunning(prev=>!prev)}>{isRunning ? 'stop' : 'start'}</button>
      <br />
      <button onClick={() => { setTime(0); setIsRunning(false) }}>reset</button>

    </>
  )
}

export default App
