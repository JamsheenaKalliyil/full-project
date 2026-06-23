import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { BASE_URL } from "../../utils/urls";
import { setProduct } from "../../redux/productSlice";
import './viewProducts.css'
import { useNavigate } from "react-router-dom";

const ViewProducts=()=>{
const dispatch=useDispatch();
const navigate=useNavigate();
const products=useSelector((state)=>state.product.product)
 
useEffect(()=>{
    const fetchProduct=async ()=>{
        try {
            const response=await axios.get(`${BASE_URL}/product/view-all-product`);
            dispatch(setProduct(response.data.products))
        } catch (error) {
           console.log(error) 
        }
    }
    fetchProduct();
},[dispatch])

   const handleViewMore=(id) =>{
       navigate(`/view-more/${id}`)
   }


    return(
        <div className='view-product-wrap'>
            {products?.map((product)=>(
                <div className="card" key={product._id}>
                 <img className="product-img" src={product.image}/>
                 <h2 className="product-name">{product.name}</h2>
                 <p className="product-description">{product.description}</p>
                 <h4 className="product-price">₹{product.price}</h4>
                 <div className="action-btn">
                    <button className=" btn btn-warning add-cart-btn" >AddToCart</button>
                     <button className=" btn btn-primary view-more-btn" onClick={()=>handleViewMore(product._id)}>ViewMore</button>
                 </div>

                </div>
            ))}
   
        </div>
    )
}

export default ViewProducts