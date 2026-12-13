// import React from 'react'

import { useContext } from "react"
import Context from "./Context";

const Button = () => {
    const {count, setCount, btnName} = useContext(Context);
  return (
    <>
    <button id="btn" onClick={()=>{setCount(count+1)}}>{btnName}</button>
    </>
  )
}

export default Button
