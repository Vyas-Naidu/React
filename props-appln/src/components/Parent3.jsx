import Child3 from "./Child3"
import { useState } from "react"

const Parent3 = () =>{
    const [msg,setMsg] = useState("Hello");
    const [arr,setArr] = useState([10,20,30,40,50]);
    const [aobj,setAobj] = useState([{ "sno":001,"sname":"One","sage":20},
                                        {"sno":002 ,"sname":"Two","sage":21},
                                        {"sno":003 ,"sname":"Three","sage":23},
                                        {"sno":004 ,"sname":"four","sage":24}]);
    const [con,setCon] = useState(true);
     return(
        <>
        <Child3 msg={msg}  arr={arr} aobj={aobj} son={con}></Child3>
        </>
    )
}
export default Parent3;