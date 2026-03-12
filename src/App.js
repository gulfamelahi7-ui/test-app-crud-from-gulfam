import logo from './logo.svg';
import './App.css';
import Curd from './components/Curd';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Laptop from './components/Laptop';
import Pratice from './components/Pratice';
import Thinkpad from './components/Thinkpad';
import Gulfam from './components/Gulfam';
import Todulist from './components/Todulist';
import { use, useState } from 'react';
import HaderPage from './components/HaderPage';
import Propsone from './components/Propsone';


function App() {
// const [listtodu,setListtodo] = useState([]);
// const addTodo=(error)=>{
//   setListtodo([... listtodu, error])
// }

  return (
    <div >
    {/* <Curd/> */}
  
    {/* <Pratice/> */}
    {/* <BrowserRouter> 
    <Routes>
      <Route exapt path='/' element={<Curd/>} />
      <Route exapt path='/addUser' element={<HaderPage/>} />
    </Routes>
     </BrowserRouter>  */}
  {/* <Laptop/> */}
  {/* <BrowserRouter> */}
  {/* <Routes> */}
     {/* <Route exapt path='/' element={<Laptop/>}/>  */}
      {/* <Route exapt path='/addUsr' element={<Pratice/>}/> */}
   {/* </Routes>  */}
   {/* </BrowserRouter>  */}
   {/* <Thinkpad/> */}

 {/* <BrowserRouter> 
<Routes>
   <Route exapt path='/' element={<Laptop/>}/> 
  <Route exapt path='/addUser' element={<Gulfam/>}></Route>
</Routes>
</BrowserRouter>  */}

{/* <Gulfam/> */}

{/* <Todulist addTodo={addTodo}/> */}

<Propsone/>

     </div>
  );
}

export default App;
