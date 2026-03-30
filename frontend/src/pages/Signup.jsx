import React from 'react'
import { useForm } from 'react-hook-form'
import { Link , useNavigate} from 'react-router'
import {zodResolver} from '@hookform/resolvers/zod'
import {z} from 'zod'  //iske sath hame @hookformresolvers ko bhi install karna hoga
import { useDispatch , useSelector } from 'react-redux'
import { registerUser } from '../AuthSlice'
import { useEffect, useState } from 'react'


const signupSchema = z.object({
  firstName:z.string().min(2,"name must be contain atleast 2 charecter"),
  emailId:z.string().email("invalid email"),
  password:z.string().min(8,"password length must must be 8 ")
})

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false)

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {isAuthenticated  ,loading ,error } = useSelector((state)=>state.auth)


  useEffect(()=>{
    if(isAuthenticated){
      navigate('/')
    }
  },[isAuthenticated,navigate])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({resolver:zodResolver(signupSchema)})
  
  
  const Submitted = (data)=>{
    dispatch(registerUser(data))
    console.log(data)
    reset();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="w-full max-w-md bg-base-100 shadow-xl rounded-xl p-8 border border-base-300  ">
       
        <h1 className="text-2xl font-bold text-center mb-6 text-base-content">
          Create your account
        </h1>

        <form
          onSubmit={handleSubmit(Submitted)}
          className="flex flex-col gap-y-4"
        >
          <div className='form-control'>
            <input
              {...register('firstName', { required: true })}
              placeholder="Username"
              className="input input-bordered w-full bg-base-200"
            />
            {errors.firstName && (
              <p className="text-error text-sm mt-1">
                {errors.firstName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              {...register('emailId', { required: true })}
              placeholder="Email"
              className="input input-bordered w-full bg-base-200"
            />
            {errors.emailId && (
              <p className="text-error text-sm mt-1">
                {errors.emailId.message}
              </p>
            )}
          </div>

         {/* Password */}
     <div>
     <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      {...register('password', { required: true })}
      placeholder="Password"
      className="input input-bordered w-full bg-base-200 pr-12"
    />
    <button
      type="button"
      onClick={() => setShowPassword((prev) => !prev)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors"
    >
      {showPassword ? (
        // Eye-off icon (hide)
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21" />
        </svg>
      ) : (
        // Eye icon (show)
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )}
    </button>
    </div>
    {errors.password && (
        <p className="text-error text-sm mt-1">
         {errors.password.message}
       </p>
     )}
     </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting || loading}
            className="btn btn-primary w-full mt-2"
            >
            {loading ? <span className="loading loading-spinner loading-sm"></span> : "Sign Up"}
             </button>
        </form>

        {error && (
          <div className="alert alert-error mt-4 py-2 text-sm">
            <span>{error}</span>
         </div>
         )}

        {/* Footer */}
        <p className="text-sm text-center text-base-content/70 mt-6">
          Already have an account?
          <Link to={'/Login'}>
              <span className="link link-primary cursor-pointer">
               Login
             </span>
          </Link>
        
        </p>
      </div>
    </div>
  )
}

export default Signup
