import { Link, Outlet } from "react-router-dom";
const Layout =()=>{
    <>
    <nav>
        <ul>
            <li>
                <Link to ="/"></Link>
            </li>
            <li>
                <Link to ="/Contact"></Link>
            </li>
            <li>
                <Link to ="/Login"></Link>
            </li>
            <li>
                <Link to ="/Product"></Link>
            </li>
            
        </ul>
    </nav>
    <Outlet/>
    </>
}
export default Layout;