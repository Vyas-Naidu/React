import { useRef } from "react";
import { useNavigate } from "react-router-dom";
 
const Login = () =>{
    const ref1 =useRef();
    const ref2 = useRef();
    const navigate = useNavigate();
    const login_fn= () =>{
        ref1.current.value == "admin" && ref2.current.value == "admin@123" ? navigate("/Dashboard") : navigate("/Error");
    }
    return(
        <>
        <fieldset>
            <legend>LOGIN</legend>
            <input type="text" ref={ref1} placeholder="Enter username"/>
            <br /><br />
            <input type="password" ref={ref2} placeholder="enter password" />
            <br /><br />
            <button onClick={login_fn}>SUBMIT</button>
        </fieldset>
        </>
    )
}
export default Login;