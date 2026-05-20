import {Link, Outlet} from "react-router-dom"
const Laptops = () =>{
    return(
        <>
        <h1> Laptops coming soon...!</h1>
        <br /> 
        <Link to="laptops/dell" style={{marginRight:200}}>DELL</Link>
        <Link to="laptops/hp" style={{marginRight:200}}>HP</Link>
        <br />
        <Outlet></Outlet>
        </>
    )
}
export default Laptops;