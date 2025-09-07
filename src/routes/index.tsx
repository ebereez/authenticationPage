import { createFileRoute, redirect } from '@tanstack/react-router'
import { useUserContext } from '../lib/store'
import { cn } from '../lib/utils'

export const Route = createFileRoute('/')({
  beforeLoad: ({context}) => {
    const {user} = context.userAuthentication
    if(!user) {
      throw redirect ({to: '/signIn'})
    }
  },
  component: Index,
})

function Index() {
  const {darkMode} = useUserContext()

  return (
    <div className={cn('min-h-[calc(100vh-3rem)] max-w-screen bg-[#f4f6f9] flex md:flex-row flex-col-reverse pt-10 justify-end md:items-center gap-7 md:gap-0',
      darkMode && 'bg-[#151e33] text-white')
    }>
      <div className='md:pl-10 md:pr-0 px-4'>
        <h1 className='font-[Bely-Display] lg:text-[45px] md:text-[32px] text-2xl mb-4 md:mb-0'>A new model for<br/>
         open collaboration
        </h1>
        <p className={cn('md:mt-6 font-[Proxima-Nova] lg:text-xl md:text-[16px] text-[#66645E] text-lg', darkMode && 'text-white')}>Run an organization where members get rewarded for thier<br />
           contributions with fractional ownership.
        </p>
      </div>

      <img src='/Illustration.svg' alt='illustation' className='md:w-[55%] md:h-auto md:grow'/>
    </div>
  )
}