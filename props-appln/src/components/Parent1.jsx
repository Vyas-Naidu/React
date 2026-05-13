import Child1 from "./Child1.jsx"
const Parent1 =() =>{
    return(
        <>
        <Child1 key1={"Hello"}
                key2={100}
                key3={true}
                key4={[10,20,30,40,50]}
                key5={{"frontend":"ReactJS","backend":"NodeJS"}}
                key6={[{ "sid":111,"sname":"sOne","sAge":20},
                        {"sid":112,"sname":"sTwo","sAge":21},
                         {"sid":113,"sname":"sThree","sAge":22},
                          {"sid":114,"sname":"sFour","sAge":23},
                          {"sid":115,"sname":"sFive","sAge":24}
                ]}

                ></Child1>
        </>
    )
}
export default Parent1;