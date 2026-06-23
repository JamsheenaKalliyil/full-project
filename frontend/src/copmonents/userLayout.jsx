import { Outlet } from "react-router-dom"
import Footer from "./footer"
import Nav from "./nav"

  

  const UserLayout=()=>{
return(
    <div>
     <Nav/>
    <Outlet/>
     <Footer/>

    </div>
)
  }

  export default UserLayout