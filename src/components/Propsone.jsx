import React, { useState } from 'react'
import Propstwo from './Propstwo';

const Propsone = () => {
const [colour,setColur] = useState('red')
const [background,setBackground] = useState('blue')
const [fontsize,setfontSize] = useState('60px')

  return (
<div>

text:<input type='text' style={{background:'yellow'}} onChange={(e)=>setColur(e.target.value)}></input>
<h1  style={{background:'blue',fontSize:'60px'}}>My cureent State is {colour}</h1>
<Propstwo   abc={colour}  back={background} font={fontsize}/>

</div>
  )
}

export default Propsone
