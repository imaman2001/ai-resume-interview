import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context"
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {

    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading} = context


    const handleLogin = async ({email, password}) => {

        setLoading(true)

        try{
            const data = await login({ email, password })   // call backend api from here
            setUser(data.user)      // this user data comes from backend Controller

        }catch(err){

        }finally{
            setLoading(false)
        }
    }

    const handleRegister = async ({username, email, password}) => {

        setLoading(true)

        try{
            const data = await register({ username, email, password })
            setUser(data.user)      // this user data comes from backend Controller
        }catch(err){

        }finally{
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)

        try{
            const data = await logout()
            setUser(null)       // set data null at frontend
        }catch(err){

        }finally{
            setLoading(false)
        }
    }

    useEffect( ()=> {
        
        const getAndSetUser = async () => {

            try{
                const data = await getMe()
                setUser(data.user)

            }catch (err){

            } finally{
                setLoading(false)
            }
        }

        getAndSetUser()
        
    },[])


    return {user, loading, handleLogin, handleRegister, handleLogout}
}




/* This is Hook layer --> it manages State + Api's layers */

// Api --> user.data
//State --> loading