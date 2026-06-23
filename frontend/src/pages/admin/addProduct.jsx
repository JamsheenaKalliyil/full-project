import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import Swal from "sweetalert2";
import { addProduct } from "../../redux/productSlice";
import "./addProduct.css";
import { BASE_URL } from "../../utils/urls";
import axios from "axios";
const AddProduct = () => {
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      price: "",
      image: "",
    },

    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      description: Yup.string().required("Description is required"),
      price: Yup.number()
        .typeError("Price must be a number")
        .required("Price is required"),
      image: Yup.string().required("Image is required"),
    }),

    onSubmit: async (values) => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          Swal.fire({
            icon: "error",
            title: "Please sign in first",
          });
          return;
        }

        const response = await axios.post(
          `${BASE_URL}/product/add-product`,
          values,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        dispatch(addProduct(response.data));

        Swal.fire({
          title: "Success",
          text: "Product added successfully.",
          icon: "success",
        });

        formik.resetForm();
      } catch (error) {
        console.log(error);
      }
    },
  });

  return (
    <div className="add-product-wrap">
      <form className="addproduct-form" onSubmit={formik.handleSubmit}>
        <h2>Add Product</h2>
        <input
          type="text"
          placeholder="Enter product name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.name && formik.errors.name && (
          <p className="errors">{formik.errors.name}</p>
        )}

        <input
          type="text"
          placeholder="Description"
          name="description"
          value={formik.values.description}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.description && formik.errors.description && (
          <p className="errors">{formik.errors.description}</p>
        )}

        <input
          type="number"
          placeholder="Product price"
          name="price"
          value={formik.values.price}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.price && formik.errors.price && (
          <p className="errors">{formik.errors.price}</p>
        )}

        <input
          type="text"
          placeholder="Product image"
          name="image"
          value={formik.values.image}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.image && formik.errors.image && (
          <p className="errors">{formik.errors.image}</p>
        )}

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
