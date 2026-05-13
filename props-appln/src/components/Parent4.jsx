import Child4 from "./Child4.jsx";
import { useState } from "react"

const Parent4 = () =>{
    const [msg,setMsg] = useState("HEllO");
    const [num,setNum] = useState(101);

    return(
        <>  
        <Child4 msg={msg}
                num={num}></Child4>
        
        </>

    )
} 
export default Parent4;