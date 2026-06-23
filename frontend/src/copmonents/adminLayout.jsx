import { Outlet } from "react-router-dom"
import AdminNav from "../pages/admin/adminNav"


  

  const AdminLayout=()=>{
return(
    <div>
     <AdminNav/>
    <Outlet/>
     

    </div>
)
  }

  export default AdminLayout