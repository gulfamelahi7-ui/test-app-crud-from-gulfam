import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const HaderPage = () => {

const [firstName,setFirstName] = useState('');
const [lastName,setLastName] = useState('');
const [address,setAddress] = useState('');
const [password,setPassword] = useState('');
const [age,setAge] = useState('');
const [email,setEmail] = useState('');
const [id,setId] = useState('');

const [data,setData] = useState([]);
const [error,setError] = useState(true);
const [loading,setLoading] = useState(false);

const nav =useNavigate();
const {state}= useLocation();


const isExistingUser=!! state.item;

useEffect(()=>{
  if(state.item){
 const {item}=state;
 setFirstName(item.firstName || "");
 setLastName(item.lastName ||  ""); 
setAddress(item.address || "");
setPassword(item.password || "");
setEmail (item.email || "");
setId(item.id || "");

  }
} , [state])

const manageUser= (e)=>{
  e.preventDefault();
  setLoading(true);
if(isExistingUser){
const {item} = state;
axios.put(`https://697246ef32c6bacb12c66ef4.mockapi.io/CreateUser/${item.id}`,{
  firstName,lastName,address,password,email,id
}).then(()=>{
  nav('/')
}).catch((error)=>{
  setError(true)
}).finally((loading)=>{
  setLoading(false)
})
}
else{
  axios.post(`https://697246ef32c6bacb12c66ef4.mockapi.io/CreateUser`,{
    firstName,lastName,address,password,age,id
  }).then(()=>{
    nav('/')
  }).catch((error)=>{
    setError(true)
  }).finally((loading)=>{
    setLoading(false)
  })
}


}

  return (
    <div>
      <form onSubmit={manageUser}>
   
  {/* //////////////////////////////////////////////// */}
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">First Name</label>
    <input type="text" class="form-control" style={{width:'400px'}} id="exampleInputEmail1" aria-describedby="emailHelp " onChange={(e)=>setFirstName(e.target.value)} value={firstName}/>
  </div>
  {/* //////////////////////////////// */}
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Last Name </label>
    <input type="text" class="form-control" style={{width:'400px'}} id="exampleInputPassword1"
    onChange={(e)=>(e.target.value)} value={lastName}/>
  </div>
  {/* ////////////////////////////////////// */}
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Email </label>
    <input type="email" style={{width:'400px'}} class="form-control" id="exampleInputPassword1"/>
  </div>
{/* ////////////////////////////////////////////// */}
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Password </label>
    <input type="password" style={{width:'400px'}} class="form-control" id="exampleInputPassword1"/>
  </div>
{/* /////////////////////////////////////////////////// */}
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Age </label>
    <input type="number" style={{width:'400px'}} class="form-control" id="exampleInputPassword1"/>
  </div>
{/* /////////////////////////////////////////////////////// */}
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Address </label>
    <input type="text" style={{width:'400px'}} class="form-control" id="exampleInputPassword1"/>
  </div>
  {/* ///////////////////////////////////////////////// */}
   
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
    </div>
  )
}

export default HaderPage
