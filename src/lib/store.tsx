import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

type UserContextType = {
    darkMode: boolean
    changeTheme : () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem("darkMode");
        return saved ? JSON.parse(saved) : false;
    })

    const changeTheme = () => {
        setDarkMode(!darkMode)
    }

    useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    }, [darkMode]);

    return (
        <UserContext.Provider value={{darkMode, changeTheme}}>
            {children}
        </UserContext.Provider>
    )
}

export const useUserContext = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}