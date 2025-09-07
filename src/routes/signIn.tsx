import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { cn } from '../lib/utils'
import { useUserContext } from '../lib/store'
import { useForm } from "react-hook-form";
import { signInSchema, type TSignInFormData } from '../lib/validator';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Eye, EyeClosed } from 'lucide-react';
import { fetcher } from '@/lib/fetcher';
import { Route as HomePage} from '.';
import { useNavigate } from '@tanstack/react-router';
import { Loader } from '@/components/ui/Loader';

export const Route = createFileRoute('/signIn')({
  component: RouteComponent,
})

function RouteComponent() {
  const {darkMode, signIn} = useUserContext();
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false)

  const {reset, register, handleSubmit, formState: {errors}} = useForm<TSignInFormData>({
    resolver: zodResolver(signInSchema)
  })

  const navigate = useNavigate();
  
  const onSubmit = async (data: TSignInFormData) => {
    setError('')
    setLoading(true)
    try{
      await fetcher('/auth/login', {
        method: 'POST',
        body: {
          username: data.email,
          password: data.password
        }
      })

      signIn(data.email, data.password)
      
      navigate({ to: HomePage.id })
    }catch(error){
        setError('Sign In failed. Please try again')  
    }finally{
      setLoading(false)
      reset()
    }
  }

  const toggleShow = () => {
      setShowPassword((prev) => !prev);
  };

  return (
    <div className ={cn('bg-[#f4f6f9] grid place-items-center w-screen grow h-[calc(100vh-3rem)] font-[Rock]',
      darkMode && 'bg-[#151e33] text-white'
    )}>
    <div className={cn('bg-white w-[302px] h-[400px] rounded-xl px-10 py-7 flex items-center flex-col shadow-md shadow-[#bcbec0]',
      darkMode && 'bg-[#1b2740] shadow-none'
    )}>
        <h1 className='text-2xl mb-[24px]'>Sign In</h1>

      <form className='text-sm w-full gap-3 flex flex-col'
        onSubmit={handleSubmit(onSubmit)}>
        <div className='flex flex-col'>
          <label htmlFor='email' className=''>Email</label>
          <input 
            {...register('email')}
            id='email' 
            type='text' 
            placeholder='Enter your email' 
            className={cn('border-[1px] border-[#D9DCED] p-2.5 rounded-sm text-[#949495]',
            darkMode && 'border-[#2a395c]'
          )}/>

          {errors.email && (
              <span className="text-red-600 text-xs">
                {errors.email.message}
              </span>
          )}
        </div>

        <div className='flex flex-col'>
          <label htmlFor='password' className=''>Password</label>
          <div className='relative'>
            <input 
              {...register('password')}
              id='password' 
              type={showPassword ? 'text' : 'password'} 
              placeholder='Enter your password' 
              className={cn('border-[1px] border-[#D9DCED] py-2.5 pl-2.5 pr-12 rounded-sm text-[#949495]',
              darkMode && 'border-[#2a395c]'
            )}/>

            <button
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  onClick={toggleShow}
                >
                  {showPassword ? <Eye className="w-4 h-4"/> : <EyeClosed className="w-4 h-4"/>}
            </button>
          </div>
          
          <p className="text-end">
            <Link to='/resetPassword' className="text-[#E65B7C] hover:text-[#e30c3e] text-[10px]">Forgot password?</Link>
          </p>

          {errors.password && (
              <span className="text-red-600 text-xs">
                {errors.password.message}
              </span>
          )}
        </div>
        <button className={cn('border-[1px] p-2.5 bg-[#E65B7C] text-white border-[#E65B7C] rounded-sm shadow-[#E65B7C] shadow-sm  hover:bg-[#ed496f] transition-all duration-300 ease-in-out',
          darkMode && 'shadow-none'
        )}>
          Sign In
        </button>

        <p className='text-center'>Don't have an account?{' '} 
          <Link to='/signUp' className="text-[#E65B7C] hover:text-[#e30c3e]">Sign Up</Link>
        </p>
        
        {loading && <span className="grid place-items-center mt-5"><Loader/></span>}
        {error && <span className="grid place-items-center mt-5 text-red-600">{error}</span>}
      </form>
    </div> 
  </div>
  )
}
