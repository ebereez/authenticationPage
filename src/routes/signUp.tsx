import { createFileRoute } from "@tanstack/react-router";
import { cn } from '../lib/utils'
import { useUserContext } from '../lib/store'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type TSignUpFormData } from "../lib/validator";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { fetcher } from "@/lib/fetcher";
import { useNavigate } from "@tanstack/react-router";
import { Route as EmailVerification } from "./emailVerfifcation";
import { Loader } from "@/components/ui/Loader";
import { toast, Toaster } from "sonner";

export const Route = createFileRoute("/signUp")({
  component: SignUp,
});

function SignUp() {
  const {darkMode} = useUserContext();
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false);

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TSignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const navigate = useNavigate();

  const onSubmit = async (data: TSignUpFormData) => {
    setLoading(true)
    setError('')
    try {
    await fetcher('/users' , {
      method: 'POST',
      body: {
        username: data.username,
        email: data.email,
        password: data.password
      }
    })
    
    toast.success('Verification email has been sent')
    setTimeout(() => {
     navigate({ to: EmailVerification.id })
    }, 1200);
    
    }catch(error){
      setError('Sign Up failed. Please try again')
    }finally {
      reset();
      setLoading(false)
    }
    
  };

  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });

  const toggleShow = (field: "password" | "confirmPassword") => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className={cn("bg-[#f4f6f9] grid place-items-center w-screen h-[calc(100vh-3rem)] font-[Rock]",
      darkMode && 'bg-[#151e33] text-white'
    )}>
      <Toaster />
      <div className={cn("bg-white w-[325px] h-[505px] rounded-xl px-10 py-7 flex items-center flex-col shadow-md shadow-[#bcbec0]",
        darkMode && 'bg-[#1b2740] shadow-none'
      )}>
        <h1 className="text-lg mb-[20px]">Sign up for free</h1>

        <form
          className="text-sm w-full gap-1 flex flex-col justify-center"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col">
            <label htmlFor="username">
              Username
            </label>
            <input
              type='text'
              id="username"
              {...register("username")}
              placeholder="Enter your username"
              className={cn("border-[1px] border-[#D9DCED] p-2.5 rounded-sm text-[#949495]",
                darkMode && 'border-[#2a395c]')}
            />

            {errors.username && (
              <span className="text-red-600 text-xs">
                {errors.username.message}
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <label htmlFor="email">
              Email
            </label>
            <input
              type="text"
              id="email"
              {...register("email")}
              placeholder="Enter your email"
              className={cn("border-[1px] border-[#D9DCED] p-2.5 rounded-sm text-[#949495]",
                darkMode && 'border-[#2a395c]')}
            />

            {errors.email && (
              <span className="text-red-600 text-xs">
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <label htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword.password ? 'password' : 'text'}
                id="password"
                {...register("password")}
                placeholder="Enter your password"
                className={cn("border-[1px] border-[#D9DCED] py-2.5 pl-2.5 pr-12 rounded-sm text-[#949495] w-full",
                  darkMode && 'border-[#2a395c]'
                )}
              />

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

          <button className={cn('border-[1px] p-2.5 bg-[#E65B7C] text-white border-[#E65B7C] rounded-sm shadow-[#E65B7C] shadow-sm hover:bg-[#ed496f] transition-all duration-300 ease-in-out',
            darkMode && 'shadow-none'
          )}>
            Sign Up
          </button>

          <p className="text-center">
            Already have an account?{" "}
            <Link to='/signIn' className="text-[#E65B7C] hover:text-[#e30c3e]">Sign In</Link>
          </p>

          {loading && <span className="grid place-items-center mt-5"><Loader/></span>}
          {error && <span className="grid place-items-center mt-5 text-red-600">{error}</span>}
        </form>
      </div>
    </div>
  );
}
