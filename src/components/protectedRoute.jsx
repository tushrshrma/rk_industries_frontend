import { useEffect , useState } from "react";
import fetchData from "../utils/api";
import { Navigate } from "react-router-dom";
import Spinner from "./Spinner";

const ProtectedRoute = ({ children }) => {

    const [isValid , setIsValid] = useState(null)

useEffect(() => {

    const token = localStorage.getItem('token');

    if(!token) return setIsValid(false);

    const check = async () => {
        try {
            
            const res = await fetchData('/auth/validate');
            if (res.status === 200) {
                setIsValid(true);
                return ;
            };
            setIsValid(false)

        } catch (err) {
            console.log(err)
            setIsValid(false);
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            localStorage.removeItem('fullName');
        }
    }
    check();
} , [])
   
    if (isValid === null) return <Spinner/>
    return isValid ? children : <Navigate to="/" replace/>;
}

export default ProtectedRoute