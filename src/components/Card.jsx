// import React from 'react'

import Button from "./Button"

const Card = ({name, email}) => {
  return (
    <>
        <div className="card">
            <h3>{name}</h3>
            <p>{email}</p>
            <div id="btn-container">
                <Button/>
            </div>
        </div>
    </>
  )
}

export default Card
