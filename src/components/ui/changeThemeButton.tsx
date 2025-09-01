import { cn } from "@/lib/utils";
import { useUserContext } from "@/lib/store";
import { Moon } from "lucide-react";
import { Sun } from "lucide-react";

const ChangeThemeButton = () => {
  const {darkMode, changeTheme} = useUserContext();

  return (
    <button
        onClick={changeTheme}
        className={cn(
        "p-2 rounded-full hover:bg-[#e4e3e3]",
        darkMode && "hover:bg-[#1f2c4c]"
        )}
    >
        {darkMode ? (
        <Sun className="w-4 h-4" />
        ) : (
        <Moon className="w-4 h-4" />
        )}
    </button>
  )
}

export {ChangeThemeButton}