import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { googleLoginApi, loginApi, registerApi } from '../Services/ApiServices';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";


export default function Auth({insideRegister}) {

  const navigate=useNavigate()

  const [userDetails,setUserDetails]=useState({
    username:'',
    email:'',
    password:''
  })
  console.log(userDetails);

  const handleRegister=async()=>{
    try{
      const res=await registerApi(userDetails)
      console.log(res);
      
    }
    catch(err){
      console.log(err);
      
    }
  }
  
  const handleLogin=async()=>{
    try{
      const res=await loginApi(userDetails)
      console.log(res);
        if(res.status==201){
        sessionStorage.setItem('userData',JSON.stringify(res.data.existingUser))
        sessionStorage.setItem('userToken',res.data.token)
        const user=JSON.parse(sessionStorage.getItem('userData'))
        if(user.role=="admin"){
          navigate('/admindashboard')
        }else if(user.role=="collector"){
          navigate('/volunteerdashboard')
        }else{
          navigate('/')
        }
      }
      
    }
    catch(err){
      console.log(err);
      
    }
  }

  const handleGooglelogin=async(credentials)=>{
    try{
      console.log(credentials);
      const {username,email,password,picture}=credentials
      const res=await googleLoginApi({email,password:"googlepassword",username,picture})
      console.log(res);
      if(res.status===200 || res.status===201){
        sessionStorage.setItem('user',JSON.stringify(res.data.existingUser || res.data.newUser))
        sessionStorage.setItem('userToken',res.data.token)
        navigate('/')
      }
      
    }
    catch(err){
      console.log(err);
      
    }
  }
  

  return (
    <div>
<div className="mx-auto flex min-h-[500px] max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl md:flex-row my-15">

  {/* Image */}
  <div className="w-full md:w-1/2">
    <img
      src="https://img.freepik.com/premium-photo/sustainability-environment-image_624163-1647.jpg?w=2000"
      alt=""
      className="h-64 w-full object-cover md:h-full"
    />
  </div>

  {/* Inputs */}
  <div className="flex w-full flex-col justify-center gap-6 bg-green-50 p-8 md:w-1/2 md:p-12">

       {insideRegister ?
        <div>
                <h1 className="mb-4 text-center font-serif text-4xl font-bold text-green-900">
        Register
      </h1>
        </div>
      :
              <div>
                <h1 className="mb-4 text-center font-serif text-4xl font-bold text-green-900">
        Login
      </h1>
        </div>
      }
  {
    insideRegister&&(
          <input
          onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})}
      type="text"
      placeholder="Username"
      className="w-full rounded-xl border border-green-200 bg-white px-5 py-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-200"
    />

    )
  }
    <input
              onChange={(e)=>setUserDetails({...userDetails,email:e.target.value})}
      type="email"
      placeholder="E-mail"
      className="w-full rounded-xl border border-green-200 bg-white px-5 py-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-200"
    />

    <input
              onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})}
      type="password"
      placeholder="Password"
      className="w-full rounded-xl border border-green-200 bg-white px-5 py-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-200"
    />



{
  insideRegister ? (
<div>
        <button
        onClick={handleRegister}
      type="button"
      className="w-full rounded-xl bg-green-700 px-5 py-4 font-bold text-white shadow-md transition duration-300 hover:bg-green-800 hover:shadow-lg focus:ring-4 focus:ring-green-300"
    >
      Register
    </button>
      <div className="flex justify-center gap-2 text-sm text-gray-600 p-5">
      <div>Already have an account?</div>
      <Link
        to="/login"
        className="font-semibold text-green-700 transition hover:text-green-800 hover:underline"
      >
        Login
      </Link>
    </div>
</div>
  ) : (
<div>
          <button
          onClick={handleLogin}
      type="button"
      className="w-full rounded-xl bg-green-700 px-5 py-4 font-bold text-white shadow-md transition duration-300 hover:bg-green-800 hover:shadow-lg focus:ring-4 focus:ring-green-300"
    >
      Login
    </button>
<div className='p-5'>
  
    <GoogleLogin
  onSuccess={credentialResponse => {
    console.log(credentialResponse);
    
    const decode=jwtDecode(credentialResponse.credential)
    console.log(decode);

handleGooglelogin({
    username: decode.username,
    email: decode.email,
    picture: decode.picture,
    password: "googlepassword"
});    
  }}
  onError={() => {
    console.log('Login Failed');
  }}
/>
</div>
      <div className="flex justify-center gap-2 text-sm text-gray-600 p-5">
      <div>Don't have an account?</div>
      <Link
        to="/register"
        className="font-semibold text-green-700 transition hover:text-green-800 hover:underline"
      >
        Register
      </Link>
    </div>
</div>
  )
}

  </div>

</div>
    </div>
  )
}
