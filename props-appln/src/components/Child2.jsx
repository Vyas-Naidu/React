const Child2 = (props) =>{
    return(

        <>
        <p>{props.msg}</p>
        {
            props.bool ? <p>Hello</p> : <p>World</p>
        }
        {
            props.arr.map((element,index)=>{
                return(<p key={index}>{element}</p>)
            })
        }
        {
            props.aobj.map((element,index)=>{
                return(<p key={index}>

                    {element.sno}
                    {element.sname}
                    {element.sage}
                </p>)
            })
        }
        </>

    )
}
export default Child2;