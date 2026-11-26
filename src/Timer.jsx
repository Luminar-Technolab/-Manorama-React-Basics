import React, { useEffect, useState } from 'react'

function Timer() {
    const [seconds,setSeconds] = useState(0)
    //useEffect(()=>{ effect logic, return cleanup logic},depenedency)
    useEffect(()=>{
    const interval =    setInterval(() => {
            setSeconds(prev=>prev+1)
        }, 1000);
        return ()=>{
            clearInterval(interval)
        }
    },[])
  return (
    <div className='container my-5'><h1>Timer : {seconds} Seconds</h1></div>
  )
}

export default Timer