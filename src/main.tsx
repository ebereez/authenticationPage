import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'

// Import the generated route tree
import { routeTree } from './routeTree.gen'
import './index.css'
import { UserProvider, useUserContext} from './lib/store'

// Create a new router instance
const router = createRouter({ 
  routeTree,
  context: { userAuthentication: undefined!}
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
} 

function AppRouter() {
  const userAuthentication = useUserContext()
  return <RouterProvider router={router} context={{userAuthentication}} />
}

// Render the app
const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <UserProvider>
          <AppRouter />
      </UserProvider>
    </StrictMode>,
  )
}
