import { useState } from "react";
const Events = () =>{
    const [num,setNum] = useState(0);
    const func_one =() =>{
        setNum(num+1);
    }
    const func_two =(param1,param2) =>{
        param1 == "admin" && param2 == "admin@123" ? console.log("Login SUCCESS") : console.log("Login FAILED");
    }
    const func_three =()=>{
        console.log("DOuble click");
    }
    const func_four=(param3,param4)=>{
        param3 == "admin" && param4 == "admin@123" ? console.log("Login SUCCESS") : console.log("Login FAILED");
    }
    return(
        <>
        <button onClick={func_one}>Button1</button>
        <hr />
        <h1>{num}</h1>
        <button onClick={()=>func_two('admin','admin@123')}>Button2</button>
        <button onDoubleClick={func_three}>Button3</button>
        <button onDoubleClick={()=>func_four('admin','admin@123')}>BUTTON4</button>
        </>
    )
}
export default Events;