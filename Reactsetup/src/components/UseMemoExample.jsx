import React, { useMemo, useState } from 'react'

const UseMemoExample = () => {
    const [count,setCount] = useState(0);
    // const [text,setText] = useState("");

     const doubleCount = useMemo(()=>{
        console.log("calculating")
        return count * 2    
    },[count])
  return (
    <>
    <h1>{count}</h1>
    <h3>{doubleCount}</h3>
    <button onClick={()=> setCount(count+1)}>Double</button>
    {/* <input type="text" placeholder='write something here...' value={text} onChange={((e)=> setText(e.target.value))} /> */}
    </>
  )
}

export default UseMemoExample
