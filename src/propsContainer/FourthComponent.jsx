import React from 'react'

const FourthComponent = ({myCar}) => {

    //Applied destructuring model for simplifying
    const {name, color, year} = myCar

  return (
    <div>
        <div>{name}</div>
        <div>{color}</div>
        <div>{year}</div>
    </div>
  )
}

export default FourthComponent
