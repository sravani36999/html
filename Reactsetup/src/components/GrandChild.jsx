import React from "react";
import '../App.css'

import Child from "./Child";

const GrandChild = ({obj}) => {
    const style = {
        background: "black",
        color: "white"
    }
    return (
        <>
        <p >This is {obj.name} my age is {obj.age}</p>
        </>
    )
}

export default GrandChild