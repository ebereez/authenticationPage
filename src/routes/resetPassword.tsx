import { createFileRoute } from '@tanstack/react-router'
import { resetPasswordSchema, type TResetPasswordFormData } from '@/lib/validator';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeClosed } from 'lucide-react';
import { useUserContext } from '@/lib/store';
import { useState } from 'react';
import { useForm } from "react-hook-form";
import { cn } from '@/lib/utils';
import { fetcher } from '@/lib/fetcher';
import { useNavigate } from '@tanstack/react-router';
import { Route as SignInPage } from './signIn';
import { Loader } from '@/components/ui/Loader';

export const Route = createFileRoute('/resetPassword')({
  component: RouteComponent,
})

function RouteComponent() {
  const {darkMode} = useUserContext();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });

  const {reset, register, handleSubmit, formState: {errors}} = useForm<TResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema)
  })

  const navigate = useNavigate();

  const onSubmit = async (data: TResetPasswordFormData) => {
      setLoading(true);
      setError('');

      try{
        await fetcher('/users/1', {
          method: 'PUT',
          body: {
            password: data.password
          }
        })
  
        navigate({ to: SignInPage.id })
      }catch(error){
          setError('Failed to reset password. Try again')  
      }finally{
        reset();
        setLoading(false)
      }
    }

  const toggleShow = (field: "password" | "confirmPassword") => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className ={cn('bg-[#f4f6f9] grid place-items-center w-screen grow h-[calc(100vh-3rem)] font-[Rock]',
      darkMode && 'bg-[#151e33] text-white'
    )}>
    <div className={cn('bg-white w-[302px] h-[365px] rounded-xl px-10 py-7 flex items-center flex-col shadow-md shadow-[#bcbec0]',
      darkMode && 'bg-[#1b2740] shadow-none'
    )}>
        <h1 className='text-2xl mb-[24px]'>Reset Password</h1>

      <form className='text-sm w-full gap-3 flex flex-col'
        onSubmit={handleSubmit(onSubmit)}>
        
        <div className='flex flex-col'>
          <label htmlFor='password' className=''>Password</label>
          <div className='relative'>
            <input 
              {...register('password')}
              id='password' 
              type={showPassword.password ? 'text' : 'password'} 
              placeholder='Enter your password' 
              className={cn('border-[1px] border-[#D9DCED] py-2.5 pl-2.5 pr-12 rounded-sm text-[#949495]',
              darkMode && 'border-[#2a395c]'
            )}/>

            <button
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  onClick={() => toggleShow('password')}
                >
                  {showPassword.password ? <Eye className="w-4 h-4"/> : <EyeClosed className="w-4 h-4"/>}
            </button>
          </div>
          
          {errors.password && (
              <span className="text-red-600 text-xs">
                {errors.password.message}
              </span>
          )}
        </div>

        <div className="flex flex-col">
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showPassword.confirmPassword ? 'password' : 'text'}
                id="confirmPassword"
                {...register("confirmPassword")}
                placeholder="Confirm your password"
                className={cn("border-[1px] border-[#D9DCED] py-2.5 pl-2.5 pr-12 rounded-sm text-[#949495] w-full",
                  darkMode && 'border-[#2a395c]'
                )}
              />

              <button
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => toggleShow('confirmPassword')}
              >
                {showPassword.confirmPassword ? <Eye className="w-4 h-4"/> : <EyeClosed className="w-4 h-4"/>}
              </button>
            </div>

            {errors.confirmPassword && (
              <span className="text-red-600 text-xs">
                {errors.confirmPassword.message}
              </span>
            )}
        </div>

        
        <button className={cn('border-[1px] p-2.5 bg-[#E65B7C] text-white border-[#E65B7C] rounded-sm shadow-[#E65B7C] shadow-sm  hover:bg-[#ed496f] transition-all duration-300 ease-in-out',
          darkMode && 'shadow-none'
        )}>
          Reset Password
        </button>

        {loading && <span className="grid place-items-center mt-5"><Loader/></span>}
        {error && <span className="grid place-items-center mt-5 text-red-600">{error}</span>}

      </form>
    </div> 
  </div>
  )
}


