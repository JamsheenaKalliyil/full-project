
import { Link } from "react-router-dom"
import { signOut } from "../redux/authSlice";
import "./nav.css"

const Nav=()=>{
    
    
    return(
        <>
        <div id="content">
            <div id="caption">
                <h4>CartHub</h4>
            </div>
            <div className="nav-item-wrap">
                <Link to='/' className="nav-item">Home</Link>
                <Link to='/view-products' className="nav-item">Products</Link>
                  <Link to='/signup' className="nav-item">signup</Link>
                    <Link to='/signin' className="nav-item">signin</Link>
                
                
            </div>
        </div>
        </>
    )
}

export default Nav