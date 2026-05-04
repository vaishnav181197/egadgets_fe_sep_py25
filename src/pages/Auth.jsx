import React, { useState } from 'react'
import { userSignUpApi,userSignInApi } from '../services/allApis'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Auth() {

  const [authStatus, setAuthStatus] = useState(true)
  const [authData,setAuthData]=useState({
    first_name:"",last_name:"",email:"",username:"",password:"",confirm_password:""
  })
  const navigate=useNavigate()

  const handleSignUp=async()=>{
    console.log(authData)
    const {first_name,last_name,email,username,password,confirm_password}=authData
    if(!first_name || !last_name || !email || !username || !password || !confirm_password){
      toast.info("Enter Valid Inputs!!")
    }
    else{
      if(password===confirm_password){
        const response=await userSignUpApi(authData)
        console.log(response)
        if(response.status===201){
          toast.success("Sign Up Successfull!!")
          setAuthStatus(!authStatus)
          setAuthData({ first_name:"",last_name:"",email:"",username:"",password:"",confirm_password:""})
        }
        else{
          toast.error("Sign Up Failed!!!!")
        }
      }
      else{
        toast.warning("Passwords Mismatch!!")
      }
    }
  }

  const handleSignIn=async()=>{
    console.log(authData)
    const {username,password}=authData
    if(!username || !password){
      toast.info("Enter Valid Inputs!!")
    }
    else{
      const response=await userSignInApi(authData)
      console.log(response)
      if(response?.status===200){
        toast.success("Sign in Success!!")
        sessionStorage.setItem('token',response?.data?.token)
        sessionStorage.setItem('uname',username)
        navigate('/')
      }
      else{
        toast.error("Sign IN Failed!!")
      }
    }
  }

  return (
    <>
      <div style={{ minHeight: '100vh' }} className='d-flex justify-content-center align-items-center'>
        <div className="w-75 border shadow p-2">
          <div className="row">
            <div className="col-sm-12 col-md-6">
              <img src="https://img.freepik.com/premium-vector/login-concept-illustration_114360-739.jpg" alt="login"
                width={'100%'} />
            </div>
            <div className="col-sm-12 col-md-6 d-flex justify-content-center flex-column">
              {
                authStatus ?
                  <h2 className="text-center my-2">Sign In</h2>
                  :
                  <h2 className="text-center my-2">Sign Up</h2>
              }

              <div className='d-flex flex-column justify-content-center'>
                {
                  !authStatus &&
                  <>
                    <input type="text" placeholder='FirstName' value={authData.first_name} onChange={(e)=>{setAuthData({...authData,first_name:e.target.value})}} className="form-control mb-3" />
                    <input type="text" placeholder='LastName' value={authData.last_name} onChange={(e)=>{setAuthData({...authData,last_name:e.target.value})}} className="form-control mb-3" />
                    <input type="text" placeholder='Email' value={authData.email} onChange={(e)=>{setAuthData({...authData,email:e.target.value})}} className="form-control mb-3" />
                  </>
                }

                <input type="text" placeholder='Username' value={authData.username} onChange={(e)=>{setAuthData({...authData,username:e.target.value})}} className="form-control mb-3" />
                <input type="password" placeholder='Password' value={authData.password} onChange={(e)=>{setAuthData({...authData,password:e.target.value})}} className="form-control mb-3" />
                {
                  !authStatus &&
                  <input type="password" placeholder='Confirm Password' value={authData.confirm_password} onChange={(e)=>{setAuthData({...authData,confirm_password:e.target.value})}} className="form-control mb-3" />
                }

              </div>
              <div className="my-2 d-flex justify-content-between">
                {
                  authStatus ?
                    <button className="btn btn-outline-info" onClick={handleSignIn}>Sign IN</button>
                    :
                    <button className="btn btn-outline-info" onClick={handleSignUp}>Sign UP</button>
                }

                <button className="btn btn-link" onClick={() => setAuthStatus(!authStatus)}>{authStatus ? <>New User?</> : <>Are you already a User?</>}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Auth