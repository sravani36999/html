import React, { useState } from 'react'

const Visible = () => {
    const[visible,setVisible] = useState(false)
    const handleVisibility = () => {
        setVisible(!visible)
    }
  return (
    <>
      <button onClick={handleVisibility}>{visible?"Hide Text": "Unhide Text"}</button>
      {visible && <p> This is visible now
        </p>}
    </>
  )
}

export default Visible
