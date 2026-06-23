
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Nav from "./copmonents/nav";
import Footer from "./copmonents/footer";
import Signup from "./pages/user/signup";
import Signin from "./pages/user/signin";
import Home from "./copmonents/home";
import AdminHome from "./pages/admin/adminHome";
import AddProduct from "./pages/admin/addProduct";
import UserLayout from "./copmonents/userLayout";
import AdminProtectedRoute from "./copmonents/adminProtectedRoutes";
import AdminLayout from "./copmonents/adminLayout";
import UserProtectedRoute from "./copmonents/userProtectedRoute";
import Profile from "./pages/user/profile";
import Cart from "./pages/user/cart";
import ViewProducts from "./pages/user/viewProducts";
import ViewAllUsers from "./pages/admin/viewAllUsers";
import AdminProducts from "./pages/admin/adminProducts";
import EditProduct from "./pages/admin/editProduct";
import ViewMore from "./pages/user/viewMore";


const App = () => {
 
  

  return (
    
    <>
    


      <BrowserRouter>
  <Routes>

    {/* Public Layout */}
   <Route element={<UserLayout />}>
  {/* Public pages */}
  <Route path="/" element={<Home />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/signin" element={<Signin />} />
  <Route path="/view-products" element={<ViewProducts/>} />
  <Route path="/view-more/:id" element={<ViewMore/>} />

  {/* Protected pages */}
  <Route element={<UserProtectedRoute />}>
    <Route path="/profile" element={<Profile />} />
    <Route path="/cart" element={<Cart />} />
    
  </Route>
</Route>

  <Route element={<AdminProtectedRoute />}>
  <Route path="/admin" element={<AdminLayout />}>
    <Route index element={<AdminHome/>} />
    <Route path="add-product" element={<AddProduct/>} />
     <Route path="view-users" element={<ViewAllUsers/>} />
     <Route path="admin-products" element={<AdminProducts/>} />
      <Route path="edit-products/:id" element={<EditProduct/>} />

  </Route>
</Route>

  </Routes>
</BrowserRouter>
      
    </>
  );
};

export default App;
