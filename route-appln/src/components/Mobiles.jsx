import {Link, Outlet} from "react-router-dom"

const Mobiles = () =>{
    return(
        <>
        <h1> Mobiles coming soon...!</h1>
        <br />
        <Link to="mobiles/samsung" style={{marginRight:200}}>Samsung</Link>
        <Link to="mobiles/infinix" style={{marginRight:200}}>Infinix</Link>
        <br />
        <Outlet></Outlet>
        </>
    )
}
export default Mobiles;