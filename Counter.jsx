import React, { useState } from 'react'

function Counter() {
    const [count,setCount] = useState(0)

    const increment = ()=>{
        setCount(count=>count+1)
    }

  return (
    <div className='border rounded p-5 container text-center m-5'>
        <h1 style={{textAlign:'center'}}>Counter</h1>
        <h1 className="text-danger ">{count}</h1>
        <button onClick={increment} className="btn btn-success">Increment</button>
    </div>
  )
}

export default Counter 