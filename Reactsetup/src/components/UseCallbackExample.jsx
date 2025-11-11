import React, { useCallback, useState } from 'react'

const UseCallbackExample = () => {
    const [count,setCount] = useState(0)

    const increment = useCallback(()=>{
        console.log("class")
        setCount((prev)=>prev+1)
    },[])
  return (
    <>
    <h1>{count}</h1>
    <button onClick={increment}>Increase</button>
    </>
  )
}

export default UseCallbackExample
