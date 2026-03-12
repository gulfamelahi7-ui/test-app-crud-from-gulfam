
import axios from 'axios';
import  { useEffect, useState } from 'react'
import {  useNavigate } from 'react-router-dom';
import { MdOutlineBrowserUpdated } from "react-icons/md";
import { MdAutoDelete } from "react-icons/md";
const Curd = () => {
  const [data,setData] = useState([]);
const [error,setError] = useState(true);
const [loading,setLoading] = useState(false);


function getUser(){
  axios.get('https://697246ef32c6bacb12c66ef4.mockapi.io/CreateUser').then((responce)=>{
    setData(responce.data);
  }).catch((error)=>{
    setError(true);
  }).finally((loading)=>{
    setLoading(false)
  })
}

const history=useNavigate();
const addUser=()=>{
    return(
        history("addUser/")
    )
}


useEffect (()=>{
  getUser();
})




  return (



    <div>
        <div className='hader' >
                  <div className='orange'>
<h1 style={{color:"blue"}}>User Detial</h1>
</div>
<div class="input-group mb-3 " style={{width:'300px',display:'flex',alignItems:'center',justifyContent:'center'}}>
     Search:
  <input type="text" class="form-control" placeholder="write"  />
</div>
<button type="button" class="btn btn-danger" onClick={addUser} >New User Add</button>
    </div>
{/* ///////////////////// */}
<table class="table"/>
  <thead>
    <tr className='table'>
      <th scope="col">id</th>
     
      <th scope="col">FirstName</th>
      <th scope="col">LastName</th>
      <th scope="col">email</th>
      <th scope="col">password</th>
      <th scope="col">age</th>
      <th scope="col">address</th>
       <th scope="col">no</th>
        <th scope="col">action</th>
    </tr>
  </thead>
{/* ///////////////////////////////////// */}
{data.map((item,index)=>{
  return(
    <div>
    <tr className='column'>
      <td>{item.id}</td>
      
      <td>{item.firstName}</td>
      <td>{item.lastName}</td>
      <td>{item.email}</td>
      <td>{item.password}</td>
      <td>{item.age}</td>
        <td>{item.address}</td>
          <th scope="row">{index}</th>
            <th scope="row">
<div>
  <MdOutlineBrowserUpdated style={{fontSize:"25px",marginRight:"20px"}} onClick={()=>history('/addUser',{state:{item}})}   />

<MdAutoDelete style={{fontSize:"25px"}} />
</div>


              </th> 
            
    </tr>
{/* ////////////////// */}


    </div>
  )
})}





    </div>
  )
}

export default Curd
