import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

export type User = {
    email: string,
    password: string
} 

export type UserContextType = {
    darkMode: boolean
    changeTheme : () => void
    signIn: (email: string, password: string) => void
    logOut: () => void
    user: User | null
    loading: boolean
    token: string | null
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem("darkMode");
        return saved ? JSON.parse(saved) : false;
    })
    const [user, setUser] = useState<User| null>(null);
    const [loading, setLoading] = useState(true)
    const [token, setToken] = useState<string | null>(null);

    const changeTheme = () => setDarkMode(!darkMode)
    
    useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    }, [darkMode]);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        const storedToken = localStorage.getItem("token");
        if (storedUser && storedToken) {
            setUser(JSON.parse(storedUser));
            setToken(storedToken);
        }
        setLoading(false);
    }, []);

    const signIn = (email: string, password: string) => {
        setUser({
            email,
            password
        })
        
    }

    const logOut = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    }

    return (
        <UserContext.Provider value={{darkMode, changeTheme, loading, signIn, logOut, user, token}}>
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