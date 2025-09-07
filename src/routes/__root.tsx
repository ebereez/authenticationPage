import {createRootRouteWithContext, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useUserContext, type UserContextType } from "../lib/store";
import { cn } from "../lib/utils";
import { Logo } from "@/components/ui/logo";
import { ChangeThemeButton } from "../components/ui/changeThemeButton";
import { Menu } from "lucide-react";
import { LogOutButton } from "@/components/ui/LogOutButton";
import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter} from "@/components/ui/sheet"

type RouterContext = {
  userAuthentication: UserContextType
} 

export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => {
    const { darkMode} = useUserContext();

    return (
      <>
        <div
          className={cn(
            "pr-3 lg:pl-7 pl-3 py-1 max-w-screen bg-[#f4f6f9] h-[3rem] flex items-center justify-between",
            darkMode && "bg-[#151e33] text-white"
          )}
        >
          <div className="flex items-center gap-2">
            <Logo />
            <h3 className="font-[futura-round-demi] text-[22px]">Open Enterprise</h3>
          </div>

          <div className="flex gap-2 lg:hidden">
            <ChangeThemeButton />
          
            <Sheet>
              <SheetTrigger asChild className="flex">
                <span className="self-center">
                  <Menu/>
                </span>
              </SheetTrigger>
              <SheetContent className={cn('min-w-screen', darkMode && 'bg-[#151e33] text-white')}>
                <SheetHeader>
                  <SheetTitle><Logo/></SheetTitle>
                </SheetHeader>

                <div className="flex flex-col gap-12 p-6 text-2xl">
                  <Link to="/" className="[&.active]:font-bold">
                    Home
                  </Link>{" "}
                  <Link to="/signUp" className="[&.active]:font-bold">
                    SignUp
                  </Link>
                  <Link to="/signIn" className="[&.active]:font-bold">
                    SignIn
                  </Link>
                </div>

                <SheetFooter>
                  <LogOutButton/>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>          

          <div className="hidden lg:justify-end lg:flex lg:gap-8 lg:mr-4 lg:items-center">
            <Link to="/" className="[&.active]:font-bold">
              Home
            </Link>{" "}
            <Link to="/signUp" className="[&.active]:font-bold">
              SignUp
            </Link>
            <Link to="/signIn" className="[&.active]:font-bold">
              SignIn
            </Link>
            
            <ChangeThemeButton />
            <LogOutButton />     
          </div>
        </div>
        <Outlet />
        <TanStackRouterDevtools />
      </>
    );
  },
});
