import { useContext } from "react"
import AuthContext from "../ContextsAndProvider/Context/AuthContext"

const useAuth = ()=>{
    const authInfo = useContext(AuthContext);
    return authInfo;
}
export default useAuth;