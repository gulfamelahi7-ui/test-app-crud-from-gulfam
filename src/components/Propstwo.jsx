import React from 'react'

const Propstwo = (props) => {
    const {abc,back,font} = props

  return (
 <div>

<h1 style={{background:back,fontSize:font}}>my name is {props.abc}</h1>
    </div>
  )
}

export default Propstwo
