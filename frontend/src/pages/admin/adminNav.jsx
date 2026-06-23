import { NavLink } from "react-router-dom";
import './adminnav.css'
const AdminNav = () => {
  return (
    <div className="admin-nav-wrap">
       
        <div className="link-wrap">
      <NavLink to="/admin">Dashboard</NavLink>
      <NavLink to="/admin/add-product">Add Product</NavLink>
      <NavLink to="/admin/admin-products">Products</NavLink>
      <NavLink to="/admin/view-users">Users</NavLink>
      
      </div>
    </div>
  );
};

export default AdminNav;
