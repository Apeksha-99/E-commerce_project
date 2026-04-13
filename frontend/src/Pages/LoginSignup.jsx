import React from 'react'
import './CSS/LoginSignup.css'
import { useState } from 'react'


const LoginSignup = () => {

  const [state,setstate] = useState("Login")
  const [formData,setformdata] = useState({
    username:"",
    password:'',
    email:''
  })

  const changeHandler = (e) =>{
setformdata({...formData,[e.target.name]:e.target.value})
  }

   const login = async() =>{
    console.log("login Function Executed", formData);
         let responseData;
await fetch('http://localhost:4000/login',{
  method:'POST',
  headers:{
    Accept:'application/form-data',
    'content-Type':'application/json'
  },
  body:JSON.stringify(formData)
}).then((response)=>response.json().then((data)=>responseData=data))
if(responseData.success){
  localStorage.setItem('auth-token',responseData.token);
  window.location.replace('/');
}
else{
  alert(responseData.errors)
}
   }


     const Signup = async() =>{
     console.log("Signup Function Executed", formData);
     let responseData;
await fetch('http://localhost:4000/signup',{
  method:'POST',
  headers:{
    Accept:'application/form-data',
    'content-Type':'application/json'
  },
  body:JSON.stringify(formData)
}).then((response)=>response.json().then((data)=>responseData=data))
if(responseData.success){
  localStorage.setItem('auth-token',responseData.token);
  window.location.replace('/');
}
else{
  alert(responseData.errors)
}
   }


  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className='loginsignup-fields'>
          {state === "Sign Up"?<input name='username' value={formData.username} onChange={changeHandler} type="text" placeholder='your name' />:<></>}
          <input name='email' value={formData.email} onChange={changeHandler} type="email" placeholder='Email Addressl' />
          <input name='password' value={formData.password} onChange={changeHandler} type="password" placeholder='Password'/>
        </div>
        <button onClick={()=>{state=="Login"?login():Signup()}}>Continue</button>
        {state ==="Sign Up"?<p className="loginsignup-login">Already have an account? <span onClick={()=>{setstate("Login")}}>Login here</span></p>:<p className="loginsignup-login">Create an account <span onClick={()=>{setstate("Sign Up")}}>Click here</span></p>}
        <div className="loginsignup-agree">
          <input type="checkbox" name='' id='' />
          <p>By continuing, i agree to the terms of use & privacy policy</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup
