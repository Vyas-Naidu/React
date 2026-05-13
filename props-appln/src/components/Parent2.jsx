import Child2 from "./Child2";
import { useState } from "react";
const Parent2 = () =>{
    
        const [msg,setMsg] = useState("hello");
        const [bool,setBool] = useState(true);
        const [arr,setArr] = useState([10,20,30,40,50]);
        const [aobj,setAobj] = useState([{ "sno":001,"sname":"One","sage":20},
                                        {"sno":002 ,"sname":"Two","sage":21},
                                        {"sno":003 ,"sname":"Three","sage":23},
                                        {"sno":004 ,"sname":"four","sage":24}

        ]);
    return(
    <>
        <Child2 msg={msg} bool={bool} arr={arr} aobj={aobj}></Child2>
</>

    )
}
export default Parent2;