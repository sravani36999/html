import React, { useState } from 'react'

const ArrayExample = () => {
    const[item,setItem] = useState(['banana','apple'])
    const[newItem,setNewItem] = useState("")
    const handleItem = () => {
        setItem([...item,newItem])
    }
  return (
    <>
      <div>
        <h1>Fruits list:</h1>
        <ul>
          {item.map((item,index)=>(
            <li key={index}>{item}</li>
          ))}
        </ul>
        <input type="text" onChange={(e)=>setNewItem(e.target.value)} />
        <button onClick={handleItem}>Add Item</button>
      </div>
    </>
  )
}

export default ArrayExample
