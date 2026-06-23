import { Navigate, Outlet } from "react-router-dom";

   

   const AdminProtectedRoute=()=>{
   
    const token=localStorage.getItem('token');
     
     const role=localStorage.getItem('role')

    if(!token){
        return <Navigate to='/signin'/>
    }
    if(role!=='admin'){
        return <Navigate to='/'/>
    }
    return <Outlet/>

   }

   export default AdminProtectedRoute