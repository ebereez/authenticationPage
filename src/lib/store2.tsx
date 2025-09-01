// type User = {
//   username: string;
//   email: string;
// };

// type AuthContextType = {
//   user: User | null;
//   token: string | null;
//   loading: boolean;
//   error: string | null;
//   signIn: (username: string, password: string) => Promise<void>;
//   signUp: (
//     username: string,
//     email: string,
//     password: string,
//     confirmPassword: string
//   ) => Promise<void>;
//   logOut: () => void;
// };

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [token, setToken] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   // fake API simulation
//   const fakeApi = (data: any, shouldFail = false) =>
//     new Promise<{ user: User; token: string }>((resolve, reject) => {
//       setTimeout(() => {
//         if (shouldFail) {
//           reject(new Error("Invalid credentials"));
//         } else {
//           resolve({
//             user: {
//               username: data.username,
//               email: data.email ?? "demo@email.com",
//             },
//             token: "fake-jwt-token",
//           });
//         }
//       }, 1000);
//     });

//   // 🔹 Sign In only needs username + password
//   const signIn = async (username: string, password: string) => {
//     setLoading(true);
//     setError(null);
//     try {
//       // if password is "fail", simulate invalid login
//       const response = await fakeApi({ username }, password === "fail");
//       setUser(response.user);
//       setToken(response.token);
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔹 Sign Up needs username, email, password, confirmPassword
//   const signUp = async (
//     username: string,
//     email: string,
//     password: string,
//     confirmPassword: string
//   ) => {
//     setLoading(true);
//     setError(null);
//     try {
//       if (password !== confirmPassword) {
//         throw new Error("Passwords do not match");
//       }

//       const response = await fakeApi({ username, email });
//       setUser(response.user);
//       setToken(response.token);
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logOut = () => {
//     setUser(null);
//     setToken(null);
//   };

//   return (
//     <AuthContext.Provider
//       value={{ user, token, loading, error, signIn, signUp, logOut }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // Hook to use auth state anywhere in your app
// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within AuthProvider");
//   return context;
// };
