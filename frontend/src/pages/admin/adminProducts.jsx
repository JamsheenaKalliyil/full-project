import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../../utils/urls";
import { setProduct } from "../../redux/productSlice";
import './adminProducts.css'
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
const AdminProducts = () => {
  const token = localStorage.getItem("token");
  const navigate=useNavigate();

  const products = useSelector((state) => state.product.product);

  const dispatch = useDispatch();
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/product/view-all-product`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        dispatch(setProduct(response.data.products));
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);

  const handleEdit=(id)=>{
    navigate(`/admin/edit-products/${id}`);
  }

  const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "Delete Product?",
    text: "You won't be able to undo this action!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  if (!result.isConfirmed) return;

  try {
    const response = await axios.delete(
      `${BASE_URL}/product/delete-product/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    dispatch(setProduct(response.data.products));

    Swal.fire({
      icon: "success",
      title: "Deleted!",
      text: "Product has been deleted successfully.",
      timer: 1500,
      showConfirmButton: false,
    });
  } catch (error) {
    console.log(error);

    Swal.fire({
      icon: "error",
      title: "Oops!",
      text: "Failed to delete the product.",
    });
  }
};

  return (
    <div className="product-table-wrap">
      <table>
        <thead>
          <tr>
            <th>Sl No</th>
            <th>image</th>
            <th>Name</th>
            <th>price</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product, index) => (
            <tr key={product._id}>
              <td>{index + 1}</td>
              <td>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img"
                />
              </td>
              <td>{product.name}</td>
              <td>{product.price}</td>
             
              <td>
                <button className="btn btn-warning" onClick={() => handleEdit(product._id)}>Edit</button>
              </td>
              <td>
                <button className="btn btn-danger" onClick={() => handleDelete(product._id)} >Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminProducts;
