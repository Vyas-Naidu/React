const Child3 =({msg,arr,aobj,con}) =>{
    return(
        <>
        <p>{msg}</p>
        {

            arr.map((element,index)=>{
                return(<p key={index}>{element}</p>)
            })
        }
         {

            aobj.map((element,index)=>{
                return(<p key={index}>{element.sno}
                                        {element.sname}
                                        {element.sage}</p>)
            })
        }

        
        </>
    )

}
export default Child3;