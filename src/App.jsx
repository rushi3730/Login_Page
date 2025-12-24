import React, { useState } from 'react'
import {toast, ToastContainer } from 'react-toastify'



function App() {

  const [fullName, setfullName] = useState('')
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  const [confirmPassword, setconfirmPassword] = useState('')
  const [error, seterror] = useState('')

  const submitHandler=(e)=>{
    e.preventDefault() 

    if(password.length<8){
      seterror('Password must be 8 characters')
      return;
    }

    if(password!=confirmPassword){
       seterror('Password & confirmPassword must be same')
       return;
    }

    if(!/[!@#$%^&*()<>.,]/.test(password)){
      seterror('Password must contains any special character')
      return;
    }

    if(!/[A-Z]/.test(password)){
      seterror('Password must contain any capital latter')
      return;
    }

    seterror('')
    setemail('')
    setfullName('')
    setpassword('')
    setconfirmPassword('')

 toast.success('Login SucessFull..👍', {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: false,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "dark",
});
    
  }

  return (
    <div className='h-screen bg-black flex items-center justify-center'>
      <div className='bg-white rounded-lg p-6 w-96'>
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">Create an Account</h2>
          <form 
            onSubmit={(e)=>{
               submitHandler(e)
               
            }}
            className="flex flex-col gap-4">
            <input
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              type="text"
              required
              name='fullName'
              placeholder="Enter Name here"
              value={fullName}
              onChange={(e)=>{
                setfullName(e.target.value)
              }}
            />
            <input
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              type="email"
              required
              placeholder="Enter Your Email"
              name='email'
              value={email}
              onChange={(e)=>{
                setemail(e.target.value);
              }}

              
            />
            <input
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              type="password"
              required
              name='password'
              placeholder="Enter Password"
              value={password}
              onChange={(e)=>{
                setpassword(e.target.value)
              }}
             
            />
            <input
            required
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              type="password"
              name='confirmPassword'
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e)=>{
                setconfirmPassword(e.target.value)
              }}
              
            />
            
            {error && (
              <p className='text-sm text-red-600 text-center font-medium'>{error}</p>
            )}
            <button
              className="text-sm px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full mt-3"
            >
              Submit
            </button>
          </form>

           <p className="text-xs text-gray-600 mt-4 text-center">
            By registering, you agree to our <span className="text-indigo-600">Terms & Conditions</span> and <span className="text-indigo-600">Privacy Policy</span>
          </p>
       </div>

       <ToastContainer>

       </ToastContainer>
    </div>
</div>
  )
}

export default App
