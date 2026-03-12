import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const Gulfam = () => {
const [firstName,setFirstName] = useState('');
const [lastName,setLastName] = useState('');
const [password,setPassword] = useState('');
const [address,setAddress] = useState('');
const [email,setEmail] = useState('');
const [id,setId] = useState('');

const {state} = useLocation();
const isExistingerUser = ! ! state?.item;
useEffect(()=>{
  if(state?.item){
    const{item} =state;
    setFirstName( item.firstName || '' ); 
        setLastName( item.firstName || '' ); 
            setPassword( item.firstName || '' ); 
                setAddress( item.firstName || '' ); 
                    setEmail( item.firstName || '' ); 
                        setId( item.firstName || '' ); 
  }
},[state]);

if(isExistingerUser){
  const {item} = state;
  axios.put(`https://697246ef32c6bacb12c66ef4.mockapi.io/CreateUser,${item.id}`,{
    firstName,lastName,password,email,id,address
  })
}
























const [data,setData] = useState([]);
const [error,setError] = useState(true);
const [loading,setLoading] = useState(false);

const nav = useNavigate();
const manageUser=(e)=>{
e.preventDefault();
setLoading(true);
axios.post(`https://697246ef32c6bacb12c66ef4.mockapi.io/CreateUser`,{firstName,lastName,address,id,email,password}).then(()=>{
    nav('/')
}).catch((error)=>{
    setError(false)
}).finally((loading)=>{
    setLoading(false)
})
}



  return (
    <div>
        <center>
<h1 style={{color:'blue',display:'flex',justifyContent:'center'}}>Manage User</h1> 
    
<form onSubmit={manageUser}>
      {/* ////////////////////////////////////////////////// */}
        <div class="mb-3" style={{display:'flex',justifyItems:'center',alignItems:'center',justifyContent:'center',}}  >
  <label for="exampleInputEmail1" class="form-label">Id</label>
    <input type="text" class="form-control" style={{width:'300px'}} onChange={(e)=>setId(e.target.value)} value={id} />
 
  </div>
  {/* /////////////////////////////////////////////////////////// */}
  <div class="mb-3" style={{display:'flex',justifyItems:'center',alignItems:'center',justifyContent:'center',}}  >
  <label for="exampleInputEmail1" class="form-label" >First Name</label>
    <input type="text" class="form-control" style={{width:'300px'}}  onChange={(e)=>setFirstName(e.target.value)} value={firstName}/>
 
  </div>
  {/* ////////////////////////////////////////////////// */}
  <div class="mb-3" style={{display:'flex',justifyItems:'center',alignItems:'center',justifyContent:'center',}}  >
  <label for="exampleInputEmail1" class="form-label">Last Name</label>
    <input type="text" class="form-control" style={{width:'300px'}} onChange={(e)=>setLastName(e.target.value)} value={lastName} />
 
  </div>
  {/* ////////////////////////////////////////////////////////// */}
      <div class="mb-3" style={{display:'flex',justifyItems:'center',alignItems:'center',justifyContent:'center',}}  >
  <label for="exampleInputEmail1" class="form-label">Address</label>
    <input type="text" class="form-control" style={{width:'300px'}} onChange={(e)=>setAddress(e.target.value)} value={address} />
 
  </div>
{/* //////////////////////////////////////////////////////////////// */}
    <div class="mb-3" style={{display:'flex',justifyItems:'center',alignItems:'center',justifyContent:'center',}}  >
  <label for="exampleInputEmail1" class="form-label">Password</label>
    <input type="password" class="form-control" style={{width:'300px'}} onChange={(e)=>setPassword(e.target.value)} value={password} />
 
  </div>
  {/* ///////////////////////////////////////////// */}
      <div class="mb-3" style={{display:'flex',justifyItems:'center',alignItems:'center',justifyContent:'center',}}  >
  <label for="exampleInputEmail1" class="form-label">Email</label>
    <input type="email" class="form-control" style={{width:'300px'}} onChange={(e)=>setEmail(e.target.value)} value={email} />
 
  </div>
  {/* ///////////////////////////////////////////////////////// */}

  

 
  <button type="button" class="btn btn-primary" >Submit</button>
</form>

</center>
</div> 
   
  )
}

export default Gulfam;