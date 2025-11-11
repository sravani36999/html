import React from "react"
import Card from "./Card"
function About(props) {
    return (
        <>
        <h1>This is about Page</h1>
        <Card props = {props.obj}/>
        </>
    )
}

export default About