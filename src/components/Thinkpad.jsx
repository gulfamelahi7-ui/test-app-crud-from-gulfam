import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { data, useNavigate } from 'react-router-dom'

const Thinkpad = () => {
        const [data,setData] = useState([])
          const [error,setError] = useState(true);
          const [loading,setLoading] = useState(false);

          function manageUser(){
            axios.get('https://697246ef32c6bacb12c66ef4.mockapi.io/CreateUser').then((responce)=>{
                setData(responce.data)
            }).catch((error)=>{
                setError(true)
            }).finally((loading)=>{
                setLoading(false)
            })
          }

          const history=useNavigate();
          const addUser=()=>{
            return(
            history('addUser')
            )
          }
          useEffect(()=>{
            manageUser()
          })

  return (
    
    <div>
        <div className='black'>
      <h1>User Details</h1>
      <div class="input-group mb-3"style={{display:'flex',justifyContent:'center'
        ,alignItems:'center',width:'300px'
      }}>
 Serach:<input type="text" class="form-control" placeholder='serach'/>

</div>
<button type="button" class="btn btn-info" onClick={addUser}>Create New User</button>
</div>
{/* ////////////////////////////////////////////////// */}

   <tr className='pink'>
      <th scope="row">Id</th>
      <td>First Name</td>
      <td>Last Name</td>
      <td>Email</td>
       <td>Address</td>
        <td>Password</td>
    </tr>
{data.map((item,index)=>{
    return(
         <tr className='pink'>
      <th scope="row">{index}</th>
      <td>{item.firstName}</td>
      <td>{item.lastName}</td>
      <td>{item.email}</td>
       <td>{item.address}</td>
        <td>{item.password}</td>
    </tr> 
    )
})}

    </div>
  )
}

export default Thinkpad

