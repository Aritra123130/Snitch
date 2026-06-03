import { setError, setLoading, setUser } from "../state/auth.slice"
import { register,login } from "../service/auth.api"
import { useDispatch } from "react-redux"
import { getMe } from "../service/auth.api"


export const useAuth = () => {

    const dispatch = useDispatch()

    async function handleRegister({ email, contactNumber, password, fullName, isSeller = false }) {

        const data = await register({ email, contactNumber, password, fullName, isSeller })

        dispatch(setUser(data.user));
        return data.user;
    }

   async function handleLogin({ email, password }) {

    const data = await login({ email, password })  ;
    dispatch(setUser(data.user));
    return data.user; 

    }

    async function handleGetMe(){
        try{
              dispatch(setLoading(true));
        const data = await getMe();
        dispatch(setUser(data));
        }catch(err){
            console.log("Error fetching user data:", err);
        }finally{
             dispatch(setLoading(false));
        }
       
       
        // return data;
    }

    return { handleRegister,handleLogin,handleGetMe }

}