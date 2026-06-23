import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { BASE_URL } from "../../utils/urls";
import { setSelectedProduct } from "../../redux/productSlice";
import './viewMore.css'

const ViewMore=()=>{
    const product=useSelector((state)=>state.product. selectedProduct)
    const {id}=useParams();
    const dispatch=useDispatch()
   useEffect(()=>{
    const fetchViewMore=async()=>{
        try {
            const response=await axios.get(`${BASE_URL}/product/view-product/${id}`)
             dispatch(setSelectedProduct(response.data.product))
            
        } catch (error) {
            console.log(error)
        }
    }
    fetchViewMore()
   },[])


   if (!product) {
  return <h2>Loading...</h2>;
}
    return(
        <div className="viewmore-wrap">
  <div className="viewmore-card">
    <img
      src={product.image}
      alt={product.name}
      className="image"
    />

    <div className="product-details">
      <h2>{product.name}</h2>

      <p>{product.description}</p>

      <h3>₹{product.price}</h3>

      <button className="buy-btn">
        Buy Now
      </button>
    </div>
  </div>
</div>
    )
}


export default ViewMore