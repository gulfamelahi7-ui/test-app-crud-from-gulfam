import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { MdOutlineBrowserUpdated } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";

const Laptop = () => {

    const [data,setData] = useState([]);
    const [error,setError] = useState(true);
    const [loading,setLoading] = useState(false);

    function getUser(){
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
    };

    useEffect (()=>{
        getUser();
    })

  return (
    <div>
          <div className='fouter'>
      <h1 style={{color:'blue'}}>Add User</h1>
<div class="input-group mb-3" style={{width:"300px",display:'flex',justifyContent:'center',alignItems:'center'}}>
    Serach:
  <input type="text" class="form-control" placeholder="Write"/>
</div>

<button type="button" class="btn btn-dark" onClick={addUser}>Create New User</button>
    </div>

  <tr className='blue'>
      <th scope="row">Id</th>
      <td>First Name</td>
      <td>Last Name</td>
      <td>Address</td>
       <td>Passsword</td>
        <td>Email</td>
    </tr>
  {data.map((item,index)=>{
    return(
        <div >
    <tr className='index'>
      <th scope="row">{index}</th>
      <td>{item.firstName}</td>
      <td>{item.lastName}</td>
      <td>{item.address}</td>
      <td>{item.password}</td>
      <td>{item.email}</td>
<td>
   <div>
          <MdOutlineBrowserUpdated onClick={()=>history('/addUser',{state:{item}})} style={{marginRight:"20px",fontSize:"30px"}}/>
          <MdDeleteForever style={{marginRight:"20px",fontSize:"30px"}}/>
        </div>
</td>

    </tr>
  </div>

      
    )
  })}




    </div>






  )
}

export default Laptop;
