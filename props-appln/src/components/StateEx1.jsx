import { useState } from "react";

const StateEx1 = () =>{
     const [str,useStr] = useState("Hello");
        
        const [arr,setArr] = useState([10,20,30,40,50]);
        const [emps,setEmps] = useState([{"eid":111,"ename":"One"},
                                            {"eid":222,"ename": "Two"}
        ]);
    return(
       <>
       <h1>{str}</h1>
        {
            arr.map((element,index)=>{
                return(<h1 key={index}>{element}</h1>)
            })
        }

        <table>
            <thead></thead>
            <tbody>
                {
                    emps.map((element,index)=>{
                        return(
                            <tr key={index}>
                                <td>{element.eid}</td>
                                <td>{element.ename}</td>
                            </tr>
                            
                        )
                    })
                }

            </tbody>
            <tfoot></tfoot>

        </table>

       </>

    )
}
export default StateEx1;