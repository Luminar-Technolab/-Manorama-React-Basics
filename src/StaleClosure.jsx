import React, { useEffect, useState } from 'react'

function StaleClosure() {
    const [count,setCount] = useState(0)
    useEffect(()=>{
      const interval =   setInterval(() => {
            setCount(count+1)
        }, 1000);

        return ()=>clearInterval(interval)
    },[count])
  return (
    <div className='fs-1 container y-5'>Count : {count}</div>
  )
}

export default StaleClosure