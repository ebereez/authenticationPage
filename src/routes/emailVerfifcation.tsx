import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useSearch } from '@tanstack/react-router'
import { fetcher } from '@/lib/fetcher'
import { cn } from '@/lib/utils'
import { useUserContext } from '@/lib/store'

export const Route = createFileRoute('/emailVerfifcation')({
  component: RouteComponent,
})

function RouteComponent() {
  const { darkMode } = useUserContext()
  const { token } = useSearch({ from: '/emailVerfifcation' }) as { token?: string }
   const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')

  useEffect(() => {
    if (!token) {
      setStatus('error')
      return
    }

    try {
      fetcher('/api/emailVerfifcation', {
        method: 'POST',
        body: token,
      })

      setStatus('success')
    }catch(error){
      setStatus('error')
    }
  }, [token])

  return (
    <div className={cn("flex items-center justify-center h-screen bg-gray-100", darkMode && 'bg-[#151e33]')}>
      <div className={cn("p-6 bg-white rounded shadow-md text-center", darkMode && 'bg-[#1b2740]')}>
        {status === 'loading' && <p className="text-blue-500">Verifying your email...</p>}
        {status === 'success' && <p className="text-green-600">✅ Email verified successfully!</p>}
        {status === 'error' && <p className="text-red-600">❌ Verification failed. Invalid or expired token.</p>}
      </div>
    </div>
  )
}
