import React from "react";

import Card from './Card'

const Profile = ({obj}) => {
    return (
        <>
            <img src={obj?.image} alt="image" />
            <h1>This is {obj.name}</h1>
            <h2>My Age is {obj.age}</h2>
        </>
    )
}

export default Profile