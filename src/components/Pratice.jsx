import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Pratice = () => {
  const [firstName,setFirstName] = useState('');
    const [lastName,setLastName] = useState('');
      const [id,setId] = useState('');
        const [address,setAddress] = useState('');
          const [password,setPassword] = useState('');
            const [email,setEmail] = useState('');

            const [data,setData]=useState([]);
             const [error,setError]=useState('');
              const [loading,setLoading]=useState('');
              
              const nav = useNavigate();
              const manageUser=(e)=>{
              e.perentDefalt();
              setLoading(true);
              axios.post(`https://697246ef32c6bacb12c66ef4.mockapi.io/CreateUser`,{firstName,lastName,address,id,password,email}).then(()=>{
                nav('/');
              }).catch((error)=>{
                setError(false)
              }).finally((loading)=>{
                setLastName(false)
              })
              }
  return (
    <div >
      <h1 style={{display:'flex',justifyContent:'center',color:'blue'}}>Manage User</h1>
      <div className='gray'>
      <form onSubmit={manageUser}>
  <div class="mb-3"  style={{width:'400px',display:'flex',justifyContent:'center',alignItems:'center'}}>
    <label for="exampleInputEmail1" class="form-label" onChange={(e)=>(e.target.value)} value={id}>Id</label>
    <input type="id" class="form-control"/>
  </div>
  <div class="mb-3" style={{width:'300px',display:'flex',justifyContent:'center',alignItems:'center'}}>
    <label for="exampleInputPassword1" class="form-label">First Name</label>
    <input type="text"/>
  </div>
  {/* ////////////////////////////////////// */}
    <div class="mb-3" style={{width:'300px',display:'flex',justifyContent:'center',alignItems:'center'}}>
    <label for="exampleInputPassword1" class="form-label">Last Name</label>
    <input type="text"/>
  </div>
  {/* ///////////////////////////////////////// */}
    <div class="mb-3" style={{width:'300px',display:'flex',justifyContent:'center',alignItems:'center'}}>
    <label for="exampleInputPassword1" class="form-label">Address</label>
    <input type="text"/>
  </div>
  {/* ////////////////////////////////////////////////////////// */}
    <div class="mb-3" style={{width:'300px',display:'flex',justifyContent:'center',alignItems:'center'}}>
    <label for="exampleInputPassword1" class="form-label">Password</label>
    <input type="password"/>
  </div>
  {/* //////////////////////////////////////////////////////////////// */}
    <div class="mb-3" style={{width:'300px',display:'flex',justifyContent:'center',alignItems:'center'}}>
    <label for="exampleInputPassword1" class="form-label">Email</label>
    <input type="email"/>
  </div>

  <button type="submit" class="btn btn-primary">Submit</button>
</form>
</div>

    </div>
  )
}

export default Pratice



