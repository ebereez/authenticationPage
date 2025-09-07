import { cn } from "@/lib/utils"
import { useUserContext } from "@/lib/store"
import { useNavigate } from "@tanstack/react-router"
import { Route as SignInPage } from "@/routes/signIn"
 
const LogOutButton = () => {
  const {darkMode, logOut} = useUserContext()
  const navigate = useNavigate();
  const LogOut = () => {
    navigate({to: SignInPage.id})
    logOut()
  }

  return (
    <button onClick={LogOut}
        className={cn(
            "bg-[#e13a61] text-white lg:px-3.5 lg:py-2 lg:text-xs lg:rounded-sm px-6 py-4 text-2xl rounded-md hover:bg-black transition-all duration-300 ease-in-out",
            darkMode && "text-white hover:bg-white hover:text-black)"
        )}
        >
        Log Out
    </button>
  )
}

export {LogOutButton}  