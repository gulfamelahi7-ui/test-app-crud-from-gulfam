import React, { useState } from 'react'

const Todulist = (props) => {
const [error,setError] = useState('');

  return (

    <div>
        <center>
  <div class="input-group mb-3" style={{width:'300px',display:'flex',justifyContent:'center',alignItems:'center'}} >
    serach:
  <input type="text" class="form-control" placeholder="Write me now"  onChange={(e)=>setError(e.target.value)}/>
</div>    
<button type="button" class="btn btn-info" onClick={()=>{
props.addTodo(error)
setError("")
}} >Add me</button>
<h1>{error}</h1>
</center>

    </div>
  )
}

export default Todulist
